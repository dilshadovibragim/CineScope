import { Component } from 'react';
import ErrorState from './ErrorState.jsx';

/** Last line of defence: a render error shows a friendly screen instead of a blank page. */
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Unhandled UI error:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="container page">
        <ErrorState
          level={1}
          title="This page crashed"
          message="Something unexpected happened. Reloading usually fixes it."
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }
}
