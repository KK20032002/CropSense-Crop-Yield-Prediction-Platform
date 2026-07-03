import { History } from "lucide-react";

const MOCK_HISTORY = [
  { area: "India", item: "Rice, paddy", year: 2024, prediction: 38421.12 },
  { area: "Brazil", item: "Soybeans", year: 2023, prediction: 29840.55 },
  { area: "Kenya", item: "Maize", year: 2024, prediction: 15230.09 },
  { area: "France", item: "Wheat", year: 2022, prediction: 71204.88 },
];

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <span className="label-eyebrow">History</span>
        <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight sm:text-[2.1rem]">
          Past predictions
        </h1>
        <p className="mt-2 max-w-xl text-sm text-ink/60 dark:text-parchment/60">
          A running log of every estimate you've generated. Interface preview —
          connect this view to your prediction history store when ready.
        </p>
      </div>

      <div className="glass-panel p-1.5">
        <div className="rounded-[1.6rem] bg-white/40 p-2 dark:bg-ink-3/50">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-ink/40 dark:text-parchment/40">
                <th className="px-5 py-3 font-medium">Area</th>
                <th className="px-5 py-3 font-medium">Crop</th>
                <th className="px-5 py-3 font-medium">Year</th>
                <th className="px-5 py-3 text-right font-medium">Predicted yield</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_HISTORY.map((row, i) => (
                <tr
                  key={i}
                  className="border-t border-ink/[0.06] transition-colors hover:bg-chlorophyll-500/[0.04] dark:border-white/[0.06]"
                >
                  <td className="px-5 py-3.5 font-medium">{row.area}</td>
                  <td className="px-5 py-3.5 text-ink/70 dark:text-parchment/70">{row.item}</td>
                  <td className="px-5 py-3.5 font-mono text-ink/60 dark:text-parchment/60">
                    {row.year}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono font-semibold text-chlorophyll-600 dark:text-chlorophyll-300">
                    {row.prediction.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-ink/35 dark:text-parchment/35">
        <History className="h-3.5 w-3.5" />
        Showing sample data — this view is UI only for now.
      </div>
    </div>
  );
}
