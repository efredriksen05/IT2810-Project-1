# T12-Project-1: Rick and Morty character explorer

## Virtual machine

The webpage can be accessed through a virtual machine at:

- http://it2810-12.idi.ntnu.no/project1/

## Overview

This project collects and displays data from an external REST API for the popular TV show _Rick and Morty_. To demonstrate the application's functionality and navigation without using an unnecessarily large dataset, only the first page of characters is fetched from the API. Users can search for and filter characters using the search bar or filter menu, and clear all selected filters at once with the `Clear all filters` button. More detailed information about each character can be viewed by clicking the `Details` button. Each character card also has a star button that allows users to add characters to their favorites.

The API documentation can be found here:

- https://rickandmortyapi.com/documentation

## Get started

Before running the project, make sure you have `Node.js v24.6.X+` and `npm v11.+` installed on your machine. Install the project dependencies with:

```bash
npm install
```

Start the development server with:

```bash
npm run dev
```

The webpage will then be available at the local URL provided in the terminal (http://localhost:5173/project1/). The `/project1/` path comes from the `base` option in `vite.config.ts`, which matches the path the app is served from on the virtual machine.

Other useful commands:

```bash
npm run lint      # check the code with ESLint
npm run format    # check formatting with Prettier
npm run build     # type-check and build the app to dist/
```

## Build and deployment

The app is served by Apache on the group's virtual machine. Because `base` is set to `/project1/` in `vite.config.ts`, the production build works when it is placed in `/var/www/html/project1` on the VM. To deploy a new version, build the project locally and copy it to the VM (requires NTNU network or VPN):

```bash
npm run build
scp -r dist <username>@it2810-12.idi.ntnu.no:/tmp/
```

Then log in to the VM and replace the old version:

```bash
ssh <username>@it2810-12.idi.ntnu.no
sudo rm -r /var/www/html/project1
sudo mv /tmp/dist /var/www/html/project1
```

Before deploying, we check that `npm run lint`, `npm run format`, `npm test -- --run` and `npm run build` complete without errors or warnings.

## Tests

The project has a test line coverage of 98% (97% of statements) in the files that are covered by tests. `main.tsx`, `App.tsx` and `Footer.tsx` only render other components and static content, and are not included in the measurement. To measure and review the current test coverage, run the following command in the terminal:

```bash
npm test -- --coverage
```

Each component, except the static `Footer.tsx`, has its own test file covering its most important functionality, including props, state and user interaction. `CharactersPage.tsx` also has a separate test file that covers the main functionality of the page, such as searching, filtering, favorites, navigation between characters and the loading, error and empty-result states. The custom hooks are tested on their own: `useFavorites` and `useCharacterFilters` for saving and restoring data in Web Storage, including invalid stored data, `useCharacters` and `useEpisodes` for successful and failed requests, and `useCharacterNavigation` for opening, closing and moving between characters. The navigation logic in `getAdjacentCharacter` is tested on its own, including wrapping around at the start and end of the list. `HeroPage.tsx` is tested for having one main heading, and `queryClient.ts` is tested for not sending new requests when the window regains focus. `CharacterCardSmall.tsx` also has a snapshot test. All API requests are mocked with `vi.stubGlobal("fetch", ...)`, so the tests never fetch data from the real API. The test files are located in the same folders as their corresponding components or pages and follow the same naming convention. To run project tests run the following command in the terminal:

```bash
npm test
```

We performed manual testing for responsiveness and user experience. On desktop, the app was tested in Arc (Chromium-based). On iPhone and iPad, all browsers use Apple's WebKit engine, the same as Safari. The testing was done in both landscape and portrait orientations on the following devices:

- iPhone 16
- iPhone 17
- iPhone 13
- iPad Air
- Macbook Air
- Macbook Pro

## Developed by

- Emma Fredriksen
- Mina Ellingsen
- Karen Skauge
- Gurveer Singh

## Technologies

The project was developed using the following technologies and tools:

- **React:** builds the user interface from components with state and props.
- **TypeScript:** adds types to the code, for example for characters and episodes, so errors are caught before the app runs.
- **Vite:** runs the development server and builds the app for production.
- **TanStack Query:** fetches data from the Rick and Morty REST API and handles caching, loading and error states.
- **HTML and plain CSS:** semantic HTML for structure and accessibility, and CSS with Flexbox, Grid and media queries for the responsive layout.
- **Web Storage:** `localStorage` keeps favorites after the browser is closed, and `sessionStorage` keeps filters during page reloads.
- **Vitest and React Testing Library:** run the tests and render components to test props, state and user interaction.
- **ESLint and Prettier:** check code quality and keep the formatting consistent.

## Project structure

```text
src/
├── api/          # Fetch functions for the Rick and Morty API and the TanStack Query client
├── assets/       # Images and icons
├── components/   # UI components with their own CSS (character cards, detail card, filters, search bar, footer)
├── hooks/        # Custom hooks for fetching data, favorites, filters and navigation
├── pages/        # The hero section and the character page
├── types/        # TypeScript types for characters and episodes
└── utils/        # Functions for filtering characters and finding the previous or next character
```

Each component, hook and page has its test file next to it, named `*.test.ts(x)`.

## Technical choices

The webpage is divided into smaller React components to separate responsibilities and make the code easier to understand, maintain and test. React state is used for data that changes during user interaction, such as the selected character, search query, and filters, while props are used to pass data and functionality between components. For example, `CharactersPage` keeps the selected filters and passes them to the `CharacterFilters` component together with a function for changing them. `CharacterFilters` only renders the options, as a dropdown on small screens and a sidebar on larger screens. The selected character and the navigation between characters are handled by the `useCharacterNavigation` hook, which uses the `getAdjacentCharacter` function to find the previous or next character in the filtered list. Character and episode data is fetched from the Rick and Morty REST API using TanStack Query. The fetch functions are placed in `src/api/`, and the components get the data through the custom hooks `useCharacters` and `useEpisodes`. This separates data fetching from the UI and makes both easier to test. TanStack Query was chosen to handle asynchronous API requests and caching, reducing the need to manually manage loading and fetched data in React state. API data is fetched when needed and is not persisted in Web Storage. The query client is configured with `staleTime: Infinity`, since the character and episode data does not change while the app is open. This prevents TanStack Query from sending the same requests again when the window regains focus.

Web Storage is used for user-specific choices. Filter selections are stored in `sessionStorage`, allowing them to survive page reloads during the same browser session. Favorites are stored in `localStorage` so that they remain available after the browser has been closed and reopened. This also allowed us to gain experience with the different persistence behavior of the two storage APIs. The logic for reading and writing Web Storage is placed in the custom hooks `useFavorites` and `useCharacterFilters`. The hooks validate stored data before using it, so the app falls back to default values instead of crashing if the stored data is invalid.

The app shows a loading message while data is being fetched, an error message with a "Try again" button if a request fails, and a separate message when a search or filter has no matches. This makes it clear to the user whether the API failed or there simply are no matching characters.

The user interface is built with our own React components and plain CSS, without third-party UI component libraries. CSS, Flexbox, and media queries are used to adapt the layout to different screen sizes and orientations.

## Improvements since the first submission

After the first submission we went through the feedback from the peer review and our own testing, and created an issue for each improvement. The most important changes are:

- **Bug fixes:** removing the displayed character from favorites while "My favorites" is active no longer leaves the detail dialog open with non-functional navigation (#36). The detail card fits and scrolls on short screens such as mobile landscape, and the hero section no longer has a fixed height (#37). Text contrast is fixed in both light and dark system color schemes (#39).
- **Accessibility:** keyboard focus moves into the detail dialog when it opens, stays there while it is open, and returns to the triggering control when it closes (#38). The page has one main heading, and decorative icons are hidden from screen readers (#54).
- **User feedback:** loading, error and empty-result messages, with the option to retry failed requests (#40).
- **Code quality:** favorites and filter persistence are extracted into custom hooks with validation of stored data (#52). The API requests are moved out of the components into `src/api/` and the query hooks `useCharacters` and `useEpisodes` (#59), and the filters are extracted into their own component, with the filter and search bar CSS moved to the components' own CSS files (#63). The navigation between characters is moved into the `useCharacterNavigation` hook, which removed two almost identical functions from `CharactersPage` (#65). Warnings from linting, building and npm install are cleaned up (#48).
- **Testing:** every test that triggers an API request now uses a mock, global mocks are restored between tests, and the coverage provider is added so coverage can be measured after a clean install (#41). New tests cover the hooks, the request states, the main heading and refetching.
- **Performance:** the query client no longer refetches data when the window regains focus (#55), and the logo and favicon are compressed from 966 kB to 50 kB in total (#54).
- **Design:** the hero section and the character cards are adjusted for mobile screens (#50).
- **Documentation and deployment:** the README documents the build, deployment and testing, and `base` is set in `vite.config.ts` so the build works under `/project1/` (#42).
- **Usability:** a `Clear all filters` button removes all selected filters at once. It is disabled when no filters are selected (#67).

## Use of AI

During development, our use of AI has been limited. Any code written with the assistance of AI is marked with a comment above the relevant code snippet. We chose this approach based on our understanding of AI and our previous experience. AI can be a great accelerator when programming, but using it effectively requires a good understanding of the fundamental principles behind the technology being used. Without this understanding it is hard to evaluate the code produced by AI and make informed decisions. Since we are still developing our understanding of React, TypeScript and the other technologies used in this project, we decided it was better to use AI as a coach rather than a developer. This approach affected our development speed, and we spent more time exploring documentation and other learning resources. However, it also gave us a better understanding of the project as a whole and helped us avoid introducing unnecessary code that we did not fully understand or know how to maintain.

We also found that establishing a shared standard for documenting AI-assisted code made it easier to be transparent about the use of AI and to review each other's work. Knowing which parts were developed with AI assistance made it easier to discuss the reasoning behind the code and evaluate whether we understood and agreed with the proposed solutions. At the same time, we recognize that we could probably have achieved a higher development speed by using AI more actively, and AI might also have helped us identify more efficient solutions in some areas. However, for this project, we felt that the benefits of prioritizing learning, transparency, and understanding outweighed the potential increase in productivity. We therefore intend to continue using this approach while gradually increasing our use of AI as our own knowledge and ability to evaluate its output improve.

In the final improvement phase, we used AI more actively as an assistant. AI helped us review the project against the requirements, find remaining issues and assist with implementing and testing some of the improvements. As before, AI-assisted code is marked with a comment, and all changes were reviewed by another group member through pull requests before they were merged. Since we now had a better understanding of the project and the technologies, it was easier to evaluate the suggestions and decide what to keep.

## Credits & Attributions

- **Rick and Morty portal image:** [CleanPNG](https://www.cleanpng.com/png-portal-morty-smith-rick-sanchez-t-shirt-hoodie-por-0k8zot/) (Contributor: Armanm).

- **Image:** [Image hosted by Flixster](https://resizing.flixster.com/PqdOlE5A1J4AiX4239nY4Lj1tj8=/fit-in/352x330/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p33270031_e_h10_aa.jpg).
  Source: Flixster. Copyright belongs to the respective rights holder.
