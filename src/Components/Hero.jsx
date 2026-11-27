
import heroImage from '../assets/hero-image.png';

function Hero() {

    return (

        <section id="home">

            <div className="hero-content">

                <h1>
                    Hi, I'm <span>Sana Bagwan</span>
                </h1>

                <p>
                    I'm a Frontend Developer | React.js Developer
                </p>

                <p className="hero-description">
                    I build modern, responsive and user-friendly web applications
                    using React.js and modern frontend technologies.
                </p>

                <a href="#projects" className="hero-button">
                    View My Projects
                </a>

                <a href="#contact" className="hero-button secondary-button">
                    Contact Me
                </a>

            </div>

            <div className="hero-image">

                <img
                    src={heroImage}
                    alt="Aesthetic developer workspace"
                />

            </div>

        </section>

    );
}

export default Hero;
