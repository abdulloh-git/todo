import React, { useContext, useState } from "react";
import searchIcon from "../assets/img/search.svg";
import backIcon from "../assets/img/back.svg";
import resetIcon from "../assets/img/trailing-icon.svg";
import { TodoContext } from "../context/todoContext";
import { useTranslation } from "react-i18next";
const Navbar = () => {
  const { i18n, t } = useTranslation();
  const [show, setShow] = useState(true);
  const { search, setSearch } = useContext(TodoContext);
  const backNavbar = () => {
    setShow(true);
    setSearch("");
  };
  const [language, setLanguage] = useState(i18n.language);
  const changeLang = () => {
    const currentLang = language == "ru" ? "en" : "ru";
    i18n.changeLanguage(currentLang);
    setLanguage(currentLang);
  };
  return (
    <header className="header">
      <nav className="header__nav">
        {show ? (
          <>
            <button className="header__nav-lang" onClick={() => changeLang()}>{language}</button>
            <h1 className="header__nav-title">{t("title")}</h1>
            <button
              className="header__nav-search"
              onClick={() => setShow(false)}
            >
              <img src={searchIcon} alt="" />
            </button>
          </>
        ) : (
          <>
            <button className="header__nav-back">
              <img src={backIcon} alt="" onClick={() => backNavbar()} />
            </button>
            <input
              type="text"
              className="header__nav-input"
              placeholder={t("search") + "..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="header__nav-back" onClick={() => setSearch("")}>
              <img src={resetIcon} alt="" />
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
