import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { GiCoffeeBeans } from "react-icons/gi";
import { IoSearch } from "react-icons/io5";

interface SearchBarProps {
  variant?: "desktop" | "mobile";
}

function searchTarget(pathname: string) {
  return pathname.startsWith("/menu") ? "/menu" : "/beans";
}

const SearchBar: React.FC<SearchBarProps> = ({ variant = "desktop" }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const [value, setValue] = useState(params.get("q") ?? "");

  useEffect(() => {
    setValue(params.get("q") ?? "");
  }, [params]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = value.trim();
    const base = searchTarget(location.pathname);
    navigate(q ? `${base}?q=${encodeURIComponent(q)}` : base);
  };

  if (variant === "mobile") {
    return (
      <button
        type="button"
        onClick={() => navigate("/beans")}
        className="lg:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
        aria-label="Search coffee"
      >
        <IoSearch className="w-5 h-5" />
      </button>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="hidden lg:flex items-center border border-[#f9f3e9] rounded-full px-3 py-1.5 w-56 hover:bg-white/10 transition-colors group"
      role="search"
    >
      <IoSearch className="w-4 h-4 shrink-0" />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search ..."
        aria-label="Search drinks or beans"
        className="bg-transparent border-none outline-none text-xs ml-2 text-[#f9f3e9] placeholder-[#f9f3e9] w-full"
      />
      <button type="submit" aria-label="Submit search" className="shrink-0">
        <GiCoffeeBeans className="w-5 h-5" />
      </button>
    </form>
  );
};

export default SearchBar;
