function Contacts() {
    return (
    <section id="contacts">
            <div className="section-header">
                <h2><span className="hash">#</span>Contacts</h2>
            </div>
            <div className="contact-grid">
                <a className="contact" href="mailto:venamejinasama@gmail.com" rel="noopener">
                    <div className="contact-icon">
                        <img src="./images/Email-icon.svg" alt=""/>
                    </div>
                    <div>
                        <div className="contact-label">EMAIL</div>
                        <div className="contact-value">venamejinasama@gmail.com</div>
                    </div>
                </a>
                <a className="contact" href="#" target="_blank" rel="noopener">
                    <div className="contact-icon">
                        <img src="./images/Telegram-icon.svg" alt=""/>
                    </div>
                    <div>
                        <div className="contact-label">TELEGRAM</div>
                        <div className="contact-value">@venamejinasama</div>
                    </div>
                </a>
                <a className="contact" href="#" target="_blank" rel="noopener">
                    <div className="contact-icon">
                        <img src="./images/Github-icon.svg" alt=""/>
                    </div>
                    <div>
                        <div className="contact-label">GITHUB</div>
                        <div className="contact-value">github.com/venamejinasama</div>
                    </div>
                </a>
            </div>
        </section>

    )
}

export default Contacts