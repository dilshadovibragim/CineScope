/**
 * DEMO DATA: every film below is fictional and exists only so the interface can be developed and
 * previewed without an API key. Nothing here is real movie information. The UI labels it as demo.
 *
 * Genre ids match TMDB's genre list so URLs behave the same in demo and live mode.
 */
export const DEMO_GENRES = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 10751, name: 'Family' },
  { id: 14, name: 'Fantasy' },
  { id: 36, name: 'History' },
  { id: 27, name: 'Horror' },
  { id: 10402, name: 'Music' },
  { id: 9648, name: 'Mystery' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Science Fiction' },
  { id: 53, name: 'Thriller' },
  { id: 10752, name: 'War' },
  { id: 37, name: 'Western' },
];

// [title, tagline, logline, genre ids, rating, votes, popularity, release (days from today), runtime]
const ROWS = [
  ['The Lantern Archive', 'Every light remembers.', 'A night archivist discovers that the lamps she catalogues are recording something other than light.', [9648, 14], 8.1, 5400, 96, -140, 126],
  ['Midnight at Kestrel Bay', 'The tide keeps secrets.', 'A harbour town, a missing ferry and a map that nobody trusts.', [53, 9648], 7.6, 3200, 90, -60, 112],
  ['Paper Moons', 'Small lies, big skies.', 'Two rival puppeteers share one stage and one very long summer.', [35, 10749], 7.2, 2100, 74, -200, 104],
  ['Orbit of Strangers', 'Seven crew. One signal.', 'A deep-space relay crew receives a message addressed to someone who has not been born yet.', [878, 18], 8.4, 8800, 99, -30, 138],
  ['Salt & Cinder', 'Burn it down, build it better.', 'A salt-flat racing family bets everything on one last season.', [28, 18], 7.0, 1800, 66, -320, 121],
  ['The Glasswright’s Daughter', 'Fragile things last.', 'An apprentice glassmaker inherits a workshop and the debts that come with it.', [18, 36], 7.9, 2600, 58, -410, 133],
  ['Neon Parish', 'Faith after dark.', 'A night-shift priest and a taxi dispatcher cross paths in a city that never switches off.', [18, 80], 7.4, 2300, 71, -90, 118],
  ['A Quiet Frequency', 'Listen closer.', 'A radio hobbyist picks up a station that broadcasts tomorrow’s weather.', [878, 53], 7.8, 3900, 84, -15, 109],
  ['Hollow Meridian', 'The line moves.', 'Surveyors mapping a new border realise the land is mapping them back.', [12, 14], 6.8, 1500, 55, -260, 129],
  ['Rust Belt Lullaby', 'Home is a sound.', 'A retired foundry worker teaches his town’s children to play the machines he spent his life running.', [18, 10402], 8.0, 2900, 62, -180, 115],
  ['The Tide Clerk', 'Paperwork never sleeps.', 'A coastal records clerk uncovers the paper trail behind a vanished lighthouse.', [35, 9648], 7.1, 1700, 49, -75, 98],
  ['Velvet Static', 'Tune in. Tune out.', 'A pirate TV crew broadcasts one last show before the signal is shut down.', [35, 18], 6.9, 1400, 52, -500, 107],
  ['Ember Station', 'Keep the fire watch.', 'Rangers in a remote lookout tower face a season of fires and one unexpected visitor.', [28, 12], 7.3, 2400, 80, -45, 124],
  ['Northbound Ghosts', 'Some roads follow you.', 'A long-haul driver keeps picking up passengers who are not on any manifest.', [27, 53], 6.7, 2000, 77, -25, 101],
  ['The Last Greenhouse', 'Grow something.', 'In a drought-stricken valley, one family’s greenhouse becomes the town’s last argument.', [18], 8.2, 3100, 46, -365, 117],
  ['Copper Sky', 'The weather is watching.', 'Storm chasers follow a front that behaves like it has a destination.', [12, 878], 7.5, 2700, 68, -110, 122],
  ['Marrow Road', 'Cold ground, warm hands.', 'A winter caravan of travelling doctors crosses a mountain pass.', [18, 36], 7.7, 1900, 41, -280, 136],
  ['Sunday in Vesper', 'Everyone has a reason to stay.', 'One day, one small town, and a festival that is secretly an election.', [35, 18], 7.0, 1600, 57, -130, 102],
  ['Static Garden', 'Roots, signals, noise.', 'A botanist and an electrician try to prove a field of sunflowers is transmitting.', [878, 9648], 6.6, 1200, 39, -220, 111],
  ['Low Tide Heist', 'Eleven minutes. One window.', 'A crew plans a robbery around the only stretch of day when the sea steps back.', [80, 28], 7.4, 4200, 88, -70, 114],
  ['Atlas of Small Things', 'Notice more.', 'A documentary portrait of the objects people refuse to throw away.', [99], 8.3, 900, 28, -300, 92],
  ['The Understudy’s Hour', 'All eyes, no lines.', 'On opening night the lead disappears, and the understudy learns the play was never finished.', [18, 53], 7.6, 2200, 63, -95, 108],
  ['Glacier Line', 'Move or be moved.', 'A rail crew races a retreating glacier to finish a line that will be impossible by spring.', [12, 18], 7.1, 1300, 44, -450, 127],
  ['Brass & Starlight', 'Play it like you mean it.', 'A faded brass band is booked for a gig on a ship that does not appear on any chart.', [10402, 14], 7.5, 1750, 53, -150, 113],
  ['Harbor of Echoes', 'Say it once.', 'A sound engineer restores a harbour’s foghorn and hears an answer.', [9648, 27], 6.9, 1450, 59, -50, 105],
  ['Night Shift Cinema', 'Last showing, first love.', 'Two projectionists and one broken reel.', [10749, 35], 7.8, 3300, 72, -20, 99],
  ['Wildflower Protocol', 'Rules are seeds.', 'A seed-vault technician breaks protocol to plant the unlabelled jar.', [878, 12], 7.2, 2050, 61, -240, 125],
  ['Cold Open', 'Roll camera.', 'A struggling TV crew films a reality show about the end of the world. It is not scripted.', [35, 878], 6.5, 1100, 47, -600, 96],
  ['The Paper Cartel', 'Print is power.', 'A press owner fights to publish the one story that every advertiser wants buried.', [80, 18], 7.3, 2000, 51, -330, 130],
  ['Meridian Lake', 'Depth is relative.', 'Divers map a lake whose floor keeps changing shape.', [12, 53], 7.0, 1550, 64, 12, 110],
  ['Fox in the Signal', 'Follow the static.', 'A wildlife filmmaker tracks a fox that seems to appear in every camera trap on the continent.', [16, 10751], 7.9, 2800, 82, 30, 95],
  ['Dust Season', 'When the wind turns.', 'A dust-bowl family of musicians tours the only town still paying.', [37, 10402], 7.1, 1250, 43, 55, 119],
  ['Afterglow Club', 'Closing time is a beginning.', 'A nightclub’s final week told through the people who clean up after it.', [18, 10749], 7.4, 1650, 54, 80, 106],
  ['The Quiet Orchard', 'Nothing here is for sale.', 'An heiress returns to an orchard to find the trees have been counting the years.', [14, 9648], 7.6, 1900, 58, 120, 116],
];

const iso = (offsetDays) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

// Curated muted hues (crimson/coral first) so placeholder art stays on-brand.
const HUES = [350, 12, 28, 215, 265, 330, 195, 40];

const genreName = Object.fromEntries(DEMO_GENRES.map((g) => [g.id, g.name]));

export function buildDemoMovies() {
  return ROWS.map(([title, tagline, overview, genreIds, rating, voteCount, popularity, days, runtime], i) => ({
    id: `demo-${i + 1}`,
    title,
    tagline,
    overview,
    releaseDate: iso(days),
    year: iso(days).slice(0, 4),
    runtime,
    rating: days > 0 ? 0 : rating, // unreleased films have no rating yet
    voteCount: days > 0 ? 0 : voteCount,
    popularity,
    genres: genreIds.map((id) => ({ id, name: genreName[id] })),
    posterPath: null,
    backdropPath: null,
    hue: HUES[i % HUES.length],
    isDemo: true,
  }));
}
