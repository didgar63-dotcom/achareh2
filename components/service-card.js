import Link from "next/link";

export function ServiceCard({ service }) {
  return (
    <Link href={`/services/${service.slug}`} className="group block rounded-3xl border border-gray-100 bg-white p-5 shadow-soft hover:-translate-y-1 transition">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">{service.name}</div>
        <div className="text-sm text-gray-500">{`شروع از $${service.basePrice}`}</div>
      </div>
      <p className="mt-2 text-sm text-gray-600 line-clamp-2">{service.summary}</p>
      <div className="mt-4 text-brand-700 font-medium">رزرو کنید →</div>
    </Link>
  );
}
