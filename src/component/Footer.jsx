import {
    FaInstagram,
    FaFacebookF,
    FaYoutube,
} from "react-icons/fa";

function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footerSection">

            <div className="footerContainer">

                <div className="footerLeft">

                    <h2 className="footerHeading">
                        Layihəni bizimlə başlamağa hazırsınız?
                    </h2>

                    <h3 className="footerSubHeading">
                        Bir sorğu göndərin!
                    </h3>

                    <form className="footerForm">

                        <input
                            type="text"
                            placeholder="Ad*"
                        />

                        <input
                            type="text"
                            placeholder="Soyad*"
                        />

                        <input
                            type="email"
                            placeholder="E-mail*"
                        />

                        <button type="submit">
                            Göndərin
                            <span>→</span>
                        </button>

                    </form>

                </div>

                <div className="footerLinks">

                  
                    <a href="#">Təşkilat haqqında</a>
                    <a href="#">Beynəlxalq əlaqə</a>
                    <a href="#">Struktur</a>
                    <a href="#">Xəbərlər</a>
                    <a href="#">Karyera</a>

                </div>

                <div className="footerContact">

                    <h4>Əlaqə</h4>

                    <p>Azərbaycan, Bakı şəhəri, Heydər Əliyev Prospekti 1038</p>

                    <p>(994-12) 480 42 20</p>

                    <p>office@kyltm.gov.az</p>

                    <div className="footerSocial">

                        <a href="#">
                            <FaInstagram />
                        </a>

                        <a href="#">
                            <FaFacebookF />
                        </a>

                        <a href="#">
                            <FaYoutube />
                        </a>

                    </div>

                </div>

            </div>

            <div className="footerBottom">

                <p>
                    © {year} - Kadastr və Yerquruluşu Layihə Tədqiqat Mərkəzi
                </p>

                <p>
                    Qaydalar, şərtlər və məxfilik səhifəsi
                </p>

            </div>

        </footer>
    );
}

export default Footer;