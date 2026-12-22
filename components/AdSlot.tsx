export default function AdSlot({ label = "Рекламное место" }: { label?: string }) {
  return (
    <div className="my-4 rounded-xl border border-dashed border-slate-300 bg-white p-4 text-center text-sm text-slate-400">
      {label}
    </div>
  );
}
