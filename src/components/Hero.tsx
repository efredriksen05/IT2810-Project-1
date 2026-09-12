import heroImage from "../assets/hero.png";
import logo from "../assets/logo.png";
import "./Hero.css";

function Hero() {
    return (
        <section className="hero">
            <div className="content">
                <img className="logo" src={logo} alt="Rick and Morty" />

                <p className="description">
                    Explore every character in the TV universe Rick and Morty.
                    Enter an item name or keyword in the search bar to instantly
                    narrow down the results and find exactly what you're looking for.
                </p>

                <a className="hero_button" href="https://www.imdb.com/title/tt2861424/" target="_blank" rel="noopener noreferrer"> Read more </a>
            </div>

            <img className="characters" src={heroImage} alt="Rick and Morty characters"/>
        </section>
    );
}

export default Hero;