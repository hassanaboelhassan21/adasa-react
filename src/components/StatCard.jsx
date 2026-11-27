export default function StatCard({ icon: Icon, value, label }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-6 text-center">
      <Icon className="mx-auto text-3xl text-orange-500" />
      <p className="mt-3 text-3xl font-extrabold text-orange-400">{value}</p>
      <p className="mt-1 text-sm text-neutral-500">{label}</p>
    </div>
  );
}
