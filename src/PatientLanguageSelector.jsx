import { useState, useRef, useEffect, useMemo } from "react";

const LanguageDropdown = ({ onChange, value, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // ✅ Fix: dynamically update languages when `t` changes
  const languages = useMemo(
    () => [
      {
        code: "en",
        name: t ? t("header.languages.english") : "English",
        flag: "🇺🇸",
      },
      {
        code: "fr",
        name: t ? t("header.languages.french") : "Français",
        flag: "🇫🇷",
      },
      {
        code: "ar",
        name: t ? t("header.languages.arabic") : "العربية",
        flag: "🇸🇦",
      },
    ],
    [t]
  ); // ← dependency

  const selectedLanguage =
    languages.find((lang) => lang.code === value) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLanguageSelect = (language) => {
    setIsOpen(false);
    onChange?.(language.code);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {/* Selector Button */}
      <button
        onClick={toggleDropdown}
        className={`
            p-2 rounded-md 
            bg-slate-100 dark:bg-slate-700 
            text-slate-600 dark:text-slate-300 
            hover:bg-slate-200 dark:hover:bg-slate-600 
            transition-all duration-300
            flex items-center gap-2 min-w-32
            focus:outline-none focus:ring-2 focus:ring-blue-500/50
            ${selectedLanguage.code === "ar" ? "flex-row-reverse" : ""}
          `}
        type="button"
      >
        <span className="text-sm flex-shrink-0">{selectedLanguage.flag}</span>
        <span
          className={`flex-grow text-sm ${
            selectedLanguage.code === "ar" ? "text-right" : "text-left"
          }`}
        >
          {selectedLanguage.name}
        </span>
        <span
          className={`
              text-xs transition-transform duration-300
              ${
                selectedLanguage.code === "ar" ? "mr-auto ml-0" : "ml-auto mr-0"
              }
              ${isOpen ? "rotate-180" : ""}
            `}
        >
          ▼
        </span>
      </button>

      {/* Dropdown */}
      <div
        className={`
            absolute top-full left-0 right-0 
            bg-slate-100 dark:bg-slate-700
            border border-slate-200 dark:border-slate-600
            rounded-md mt-1 shadow-lg z-50 overflow-hidden
            transition-all duration-300
            ${
              isOpen
                ? "opacity-100 visible translate-y-0"
                : "opacity-0 invisible -translate-y-2"
            }
          `}
      >
        {languages.map((language) => (
          <div
            key={language.code}
            onClick={() => handleLanguageSelect(language)}
            className={`
                flex items-center gap-2 px-2 py-2 cursor-pointer 
                text-slate-600 dark:text-slate-300
                hover:bg-slate-200 dark:hover:bg-slate-600
                transition-all duration-200 text-sm
                ${
                  language.code === selectedLanguage.code
                    ? "bg-slate-200 dark:bg-slate-600"
                    : ""
                }
                ${language.code === "ar" ? "flex-row-reverse text-right" : ""}
              `}
          >
            <span className="text-sm flex-shrink-0">{language.flag}</span>
            <span className="flex-grow">{language.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LanguageDropdown;
