
function Projects() {

    return (

        <section id="projects">

            <h2>My <span>Projects</span></h2>

            <p className="projects-description">
                Here are some projects I have worked on
                using frontend technologies.
            </p>

            <div className="projects-container">

                {/* PROJECT 1 */}

                <div className="project-card">

                    <span className="project-number">01</span>

                    <div className="project-icon">
                        💻
                    </div>

                    <h3>Personal Portfolio Website</h3>

                    <p>
                        A personal portfolio website built using
                        React.js to showcase my skills, projects
                        and contact information with a modern
                        and responsive design.
                    </p>

                    <div className="project-tech">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>JavaScript</span>
                        <span>React.js</span>
                    </div>

                </div>


                {/* PROJECT 2 */}

                <div className="project-card">

                    <span className="project-number">02</span>

                    <div className="project-icon">
                        🌿
                    </div>

                    <h3>Virtual Herbal Garden</h3>

                    <p>
                        A virtual platform that allows users to
                        explore different medicinal plants, learn
                        about their health benefits, and understand
                        their traditional uses.
                    </p>

                    <div className="project-tech">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>JavaScript</span>
                    </div>

                </div>

            </div>

        </section>

    );

}

export default Projects;
