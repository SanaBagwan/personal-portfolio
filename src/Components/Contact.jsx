
function Contact() {

    return (

        <section id="contact">

            <h2>Get In <span>Touch</span></h2>

            <div className="contact-container">

                <div className="contact-icon">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#a855f7"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                    </svg>
                </div>

                <h3>Let's Work Together!</h3>

                <p>
                    I'm always open to discussing new opportunities,
                    creative projects and ideas.
                    Feel free to reach out to me.
                </p>

                <a
                    href="mailto:sanabagwan0987@gmail.com"
                    className="contact-button"
                >
                    Send Me an Email
                </a>

                <div className="contact-email">
                    sanabagwan0987@gmail.com
                </div>

            </div>

        </section>

    );

}

export default Contact;
