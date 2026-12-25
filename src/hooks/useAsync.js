import { useCallback, useEffect, useState } from 'react';

/**
 * Runs an async function and tracks { status, data, error }.
 *  - `fn` receives an AbortSignal; the request is cancelled when deps change or the component unmounts
 *  - stale responses can never overwrite newer ones
 *  - `reload()` runs the same request again (used by "Try again" buttons)
 */
export default function useAsync(fn, deps) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading', data: null, error: null });
    fn(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setState({ status: 'success', data, error: null });
      })
      .catch((error) => {
        if (controller.signal.aborted || error?.name === 'AbortError') return;
        setState({ status: 'error', data: null, error });
      });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, nonce]);

  const reload = useCallback(() => setNonce((n) => n + 1), []);
  return { ...state, loading: state.status === 'loading', reload };
}
