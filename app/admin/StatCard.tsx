export default function StatCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">

      <p className="text-sm text-gray-400">
        {title}
      </p>

      <p className="text-2xl font-semibold mt-2 tracking-tight">
        {value}
      </p>

    </div>
  );
}