"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, PhoneCall } from "lucide-react";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="container-max flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt="آچاره" width={140} height={36} priority />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link className="hover:text-brand-700" href="/services">خدمات</Link>
          <Link className="hover:text-brand-700" href="/pricing">قیمت‌ها</Link>
          <Link className="hover:text-brand-700" href="/about">درباره ما</Link>
          <Link className="hover:text-brand-700" href="/help">راهنما</Link>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a className="btn-outline" href="/auth/signin">ورود</a>
          <a className="btn-primary" href="/book">رزرو کن</a>
        </div>
        <button className="md:hidden p-2" onClick={()=>setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-100">
          <div className="container-max py-4 flex flex-col gap-3">
            <Link href="/services" onClick={()=>setOpen(false)}>خدمات</Link>
            <Link href="/pricing" onClick={()=>setOpen(false)}>قیمت‌ها</Link>
            <Link href="/about" onClick={()=>setOpen(false)}>درباره ما</Link>
            <Link href="/help" onClick={()=>setOpen(false)}>راهنما</Link>
            <a className="btn-primary mt-2" href="/book">رزرو کن</a>
            <a className="btn-outline" href="tel:+18001234567"><PhoneCall className="mr-2" /> 1-800-123-4567</a>
          </div>
        </div>
      )}
    </header>
  );
}
