import { useEffect, useState, useMemo } from "react";
import logo from "../assets/logo.svg";
import logo2 from "../assets/logo 2.png";
import { FiSearch, FiChevronDown } from "react-icons/fi";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoCloseOutline } from "react-icons/io5";
import logoBg from "../assets/logo-bg.png";
import { Link } from "react-router-dom";


function DaxiliNavbar() {
    const [sticky, setSticky] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav className="navbar innerPageNavbar" >
                <div className="nav-container">

                    <Link
                        to="/"
                        className="logo"
                        style={{ display: isOpen ? "none" : "flex" }}
                    >
                        <img src={logo2} alt="Logo" />
                        <div className="logo-text">
                            <h2>KADASTR VƏ YERQURULUŞU</h2>
                            <h2>LAYİHƏ - TƏDQİQAT MƏRKƏZİ</h2>
                            <p>MƏHDUD MƏSULİYYƏTLİ CƏMİYYƏT</p>
                        </div>
                    </Link>

                    <ul className="nav-menu">

                        <li className="dropdown">
                            Haqqımızda
                            <FiChevronDown className="arrow" />

                            <ul className="dropdown-menu">
                                <li> <Link to="/teskilat-haqqinda">Təşkilat haqqında</Link></li>
                                <li><Link to="/sturuktur">Struktur</Link></li>

                                <li><Link to="/bunlari-bilmek-faydalidir">Bunları bilmək faydalıdır</Link></li>
                            </ul>
                        </li>

                        <li><Link to="/Services">Xidmətlər</Link></li>

                        <li><Link to="/projects">Layihələr</Link> </li>

                        <li className="dropdown">
                            Media
                            <FiChevronDown className="arrow" />

                            <ul className="dropdown-menu">
                                <li><Link to="/xeberler">Xəbərlər</Link></li>
                                <li><Link to="/elanlar">Elanlar</Link></li>
                                <li><Link to="/foto-qalereya">Foto Qalereya</Link></li>
                                <li><Link to="/video-qalereya">Video Qalereya</Link></li>
                            </ul>
                        </li>

                        <li className="dropdown">
                            Əlaqə
                            <FiChevronDown className="arrow" />

                            <ul className="dropdown-menu">
                                <li><Link to="/Tez-tez-verilən-suallar">Tez-tez verilən suallar</Link></li>
                                <li><Link to="/elaqə-məlumatları">Əlaqə məlumatları</Link></li>
                            </ul>
                        </li>



                    </ul>
                    <button
                        className="menu-btn"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <IoCloseOutline /> : <HiOutlineMenuAlt3 />}
                    </button>
                    <div className="nav-right">



                        <button
                            onClick={() => setIsSearchOpen(true)} className="search-btn">
                            <FiSearch />
                        </button>

                    </div>

                </div>
            </nav>




            <div className={isOpen ? "mobile-menu active" : "mobile-menu"}
                style={{
                    backgroundImage: `url(${logoBg})`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right bottom",
                    backgroundSize: "180px"
                }}>
                <div className="mobile-header">

                    <Link
                        to="/"
                        className="logo" className="logo">
                        <img src={logo2} alt="Logo" />


                        <div className="mobil-logo-text">
                            <h2>KADASTR VƏ YERQURULUŞU</h2>
                            <h2>LAYİHƏ - TƏDQİQAT MƏRKƏZİ</h2>
                            <p>MƏHDUD MƏSULİYYƏTLİ CƏMİYYƏT</p>
                        </div>
                    </Link>

                    <button
                        className="close-btn"
                        onClick={() => setIsOpen(false)}
                    >
                        <IoCloseOutline />
                    </button>

                </div>


                <ul>

                    <li>
                        Haqqımızda
                        <FiChevronDown className="arrow" />
                        <ul className="mobile-submenu">
                            <li> <Link to="/teskilat-haqqinda">Təşkilat haqqında</Link></li>
                            <li><Link to="/sturuktur">Struktur</Link></li>

                            <li><Link to="/bunlari-bilmek-faydalidir">Bunları bilmək faydalıdır</Link></li>
                        </ul>
                    </li>

                    <li><Link to="/Services">Xidmətlər</Link></li>

                    <li><Link to="/projects">Layihələr</Link> </li>

                    <li>
                        Media
                        <FiChevronDown className="arrow" />
                        <ul className="mobile-submenu">
                            <li><Link to="/xeberler">Xəbərlər</Link></li>
                            <li><Link to="/elanlar">Elanlar</Link></li>
                            <li><Link to="/foto-qalereya">Foto Qalereya</Link></li>
                            <li><Link to="/video-qalereya">Video Qalereya</Link></li>
                        </ul>
                    </li>

                    <li>
                        Əlaqə
                        <FiChevronDown className="arrow" />
                        <ul className="mobile-submenu">
                            <li><Link to="/Tez-tez-verilən-suallar">Tez-tez verilən suallar</Link></li>
                            <li><Link to="/elaqə-məlumatları">Əlaqə məlumatları</Link></li>
                        </ul>
                    </li>

                    <button className="mobil-search-btn"
                        onClick={() => setIsSearchOpen(true)}>
                        <FiSearch />
                    </button>



                </ul>
            </div>

            {isSearchOpen && (
                <div className="search-overlay">

                    <div className="search-header">

                        <div className="search-input">

                            <FiSearch className="search-icon" />

                            <input
                                type="text"
                                placeholder="Burada axtarış edin"
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                            />

                        </div>

                        <button
                            className="close-search"
                            onClick={() => {
                                setIsSearchOpen(false);
                                setSearchValue("");
                            }}
                        >
                            Axtarışı bağlayın
                        </button>

                    </div>

                    <div className="search-results">

                        <p className="search-title">Tez-tez axtarılır</p>

                        <div className="result-item">
                            Təşkilat haqqında
                        </div>

                        <div className="result-item">
                            Struktur
                        </div>

                        <div className="result-item">
                            Beynəlxalq əlaqə
                        </div>

                        <div className="result-item">
                            Bunları bilmək faydalıdır
                        </div>

                    </div>

                </div>
            )}
        </>

    );
}



export default DaxiliNavbar;