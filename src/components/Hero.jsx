function Hero() {
    return (
        <section id="about" className="hero">
        <div>
            <h1> Hi, I'm <span className="gradient">Rick Astley</span></h1>
            <p>
                <span className="role">Frontend Developer</span>
            </p>          
            <p>
                Passionate about creating beautiful, functional web experiences. I specialize
                in modern frontend technologies and love bringing designs to life through 
                clean, efficient code.
            </p>
            <div className="buttons">
                <a className="btn btn-primary" href="#" id="downloadCv">
                    <img src="/images/Download.svg" alt="" />
                    Download CV
                </a>
                <a className="btn btn-contacts" href="#contacts">
                    <img src="/images/Phone.svg" alt="" className="default-phone"/>
                    <img src="/images/Green-phone.svg" alt="" className="green-phone"/>
                    Contact me
                </a>
            </div>
        </div>
        {/* <div className="avatar-card">
            <div className="avatar-inner">
                <div className="avatar-placeholder">
                    <img className="avatar" src="/images/Rick Astley1.jpg" alt="" />
                </div>
            </div>
        </div> */}
        </section>
    )
}

export default Hero