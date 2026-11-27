import HeroImage from "../assets/hero.png";
import Logo from "../assets/logo.webp";

import "./HeroPage.css";

function HeroPage() {
  return (
    <header className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <img
              className="logo"
              src={Logo}
              alt="Rick and Morty Character Explorer"
            />
          </h1>

          <p className="hero-description">
            Explore a selection of characters from the TV universe Rick and
            Morty. Search by name or use the filters to narrow down the results,
            and mark your favorites with a star.
          </p>

          <a
            className="hero-button"
            href="https://www.imdb.com/title/tt2861424/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read more
          </a>
        </div>

        <img
          className="hero-characters"
          src={HeroImage}
          alt="Rick and Morty characters"
        />
      </div>
    </header>
  );
}

export default HeroPage;
