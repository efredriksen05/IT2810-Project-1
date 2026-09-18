import HeroPage from "./pages/HeroPage";
import CharactersPage from "./pages/CharactersPage";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <HeroPage />

      <main>
        <CharactersPage />
      </main>

      <Footer />
    </>
  );
}

export default App;
