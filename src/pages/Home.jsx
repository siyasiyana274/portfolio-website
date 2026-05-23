import {
    FaInstagram,
    FaLinkedin,
    FaEnvelope,
    FaGithub
} from "react-icons/fa"

function Home() {

    return (

        <section className="page">

            <div className="home">

                <div className="home-text">

                    <h2>Hello I'm</h2>

                    <h1>Isai</h1>

                    <p className="typing">
                        Web Designer & Frontend Developer
                    </p>

                    <a href="/resume.pdf" className="btn">
                        Download Resume
                    </a>

                    <div className="social-icons">

                        <a
                            href="https://instagram.com/"
                            target="_blank"
                        >
                            <FaInstagram />
                        </a>

                        <a
                            href="https://linkedin.com/"
                            target="_blank"
                        >
                            <FaLinkedin />
                        </a>

                        <a
                            href="mailto:siyasiyana274@gmail.com"
                        >
                            <FaEnvelope />
                        </a>


                        <a
                            href="https://github.com/siyasiyana274/siyasiyana274.git"
                            target="_blank"
                        >
                            <FaGithub />
                        </a>

                    </div>

                </div>

                <div className="home-image">

                    <img src="/myphoto.jpg" alt="" />

                </div>

            </div>

        </section>

    )
}

export default Home