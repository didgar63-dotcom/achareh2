"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-max py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            خدمات خانگی حرفه‌ای، در لحظه.
          </motion.h1>
          <motion.p
            className="mt-5 text-lg text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            از نظافت تا تعمیر کولر — تکنسین‌های تاییدشده با قیمت شفاف و پشتیبانی ویژه.
          </motion.p>
          <motion.div
            className="mt-8 flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Link href="/book" className="btn-primary">رزرو سرویس</Link>
            <Link href="/services" className="btn-outline">بررسی خدمات</Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="bg-gradient-to-br from-brand-50 to-white rounded-3xl p-6 shadow-soft border border-gray-100"
        >
          <div className="grid grid-cols-2 gap-4">
            {["نظافت","تعمیر کولر","لوله‌کشی","تاسیسات برق","نقاشی","واشینگ خودرو"].map((s)=> (
              <div key={s} className="rounded-2xl border border-gray-100 p-4 bg-white">
                <div className="text-sm font-semibold">{s}</div>
                <div className="text-xs text-gray-500">شروع از $29</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
