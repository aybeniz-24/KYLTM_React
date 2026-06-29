import aboutImg from "../assets/about.jpg";

import icon1 from "../assets/Vector (1).svg";
import icon2 from "../assets/Vector (2).svg";
import icon3 from "../assets/Vector (3).svg";
import icon4 from "../assets/Vector (4).svg";
import DaxiliNavbar from "./DaxiliNavbar";
import Footer from "./Footer";
import Header from "./Header";

function TeskilatHaqqinda() {
    return (
        <>
            <section className="orgSection">

                <h2 className="orgTitle">Təşkilat haqqında</h2>

                <div className="orgContainer">

                    <div className="orgText">

                        <p>
                            "Kadastr və Yerquruluşu Layihə-Tədqiqat Mərkəzi" kadastr və
                            yerquruluşu xidmətləri sahəsində fəaliyyət göstərən Məhdud
                            Məsuliyyətli Cəmiyyətdir. Əsas fəaliyyət sahələrinə yerquruluşu və
                            xüsusi (sahəvi) təyinatlı geodeziya işlərinin aparılması, daşınmaz
                            əmlakın vahid dövlət kadastrının, dövlət torpaq kadastrının və
                            ünvan reyestrinin tərtibi və aparılması daxildir.
                        </p>

                        <p>
                            Mərkəz təsdiq edilmiş Nizamnaməsi ilə nəzərdə tutulan vəzifələrini
                            həyata keçirərkən dövlət və yerli özünüidarəetmə orqanları,
                            beynəlxalq və qeyri-hökumət təşkilatları ilə əməkdaşlıq edir.
                        </p>

                        <p>
                            Missiyamız tərəfdaşlarımıza milli və beynəlxalq standartlara uyğun
                            yüksək keyfiyyətli kadastr və geodeziya xidmətləri göstərmək,
                            innovativ həllər təqdim etməkdir.
                        </p>

                    </div>

                    <div className="orgImage">
                        <img src={aboutImg} alt="Təşkilat haqqında" />
                    </div>

                </div>

                <div className="orgCards">

                    <div className="orgCard">
                        <img src={icon1} alt="Peşəkarlıq" />

                        <h3>Peşəkarlıq</h3>

                        <p>
                            Göstərdiyimiz hər bir xidmətdə peşəkarlığı və keyfiyyəti təmin
                            etmək.
                        </p>
                    </div>

                    <div className="orgCard">
                        <img src={icon2} alt="Dürüstlük" />

                        <h3>Dürüstlük</h3>

                        <p>
                            Fəaliyyətimizdə dürüstlük, şəffaflıq və hesabatlılıq prinsiplərinə
                            sadiq qalırıq.
                        </p>
                    </div>

                    <div className="orgCard">
                        <img src={icon3} alt="İnnovasiya" />

                        <h3>İnnovasiya</h3>

                        <p>
                            Müasir texnologiyalardan istifadə edərək innovativ həllər təqdim
                            edirik.
                        </p>
                    </div>

                    <div className="orgCard">
                        <img src={icon4} alt="Əməkdaşlıq" />

                        <h3>Əməkdaşlıq</h3>

                        <p>
                            Dövlət qurumları və tərəfdaşlarla səmərəli əməkdaşlığa üstünlük
                            veririk.
                        </p>
                    </div>

                </div>

            </section>

        </>

    );
}

export default TeskilatHaqqinda;