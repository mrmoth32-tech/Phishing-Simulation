"use client";

import { Menu, Mail, Search, X } from "lucide-react";

type Props = {
  search: string;
  onSearch: (value: string) => void;
  onMenu: () => void;
  userInitial: string;
};

export default function TopBar({ search, onSearch, onMenu, userInitial }: Props) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 px-3 md:gap-4 md:px-4">
      {/* Logo block — same width as sidebar on desktop */}
      <div className="flex shrink-0 items-center gap-2 md:w-40 lg:w-56">
        <button
          onClick={onMenu}
          aria-label="เปิดเมนู"
          className="rounded-full p-2 text-[#444746] hover:bg-[#E8EAED] md:hidden"
        >
          <Menu size={22} />
        </button>
        <Mail size={26} className="text-[#D93025]" />
        <span className="hidden text-[22px] text-[#5F6368] sm:inline">Email</span>
      </div>

      {/* Search */}
      <div className="flex h-12 max-w-3xl flex-1 items-center gap-3 rounded-full bg-[#EAF1FB] px-4 focus-within:bg-white focus-within:shadow">
        <Search size={20} className="shrink-0 text-[#444746]" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="ค้นหาอีเมล"
          className="min-w-0 flex-1 bg-transparent text-base text-[#202124] outline-none placeholder:text-[#5F6368]"
        />
        {search && (
          <button onClick={() => onSearch("")} aria-label="ล้างการค้นหา">
            <X size={18} className="text-[#444746]" />
          </button>
        )}
      </div>

      {/* Avatar */}
      <div className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1A73E8] text-sm font-medium text-white">
        {userInitial}
      </div>
    </header>
  );
}
