import { Card } from "@/components/ui/card"
import type { MasteryLevel, TopicMastery } from "@/lib/social-studies-mastery"

const LEVELS: Record<MasteryLevel, { label: string; chip: string; bar: string }> = {
  "strong": { label: "Strong", chip: "bg-emerald-100 text-emerald-800", bar: "bg-emerald-500" },
  "getting-there": { label: "Getting there", chip: "bg-amber-100 text-amber-800", bar: "bg-amber-500" },
  "needs-review": { label: "Needs review", chip: "bg-rose-100 text-rose-800", bar: "bg-rose-500" },
  "not-started": { label: "Not seen yet", chip: "bg-slate-100 text-slate-600", bar: "bg-slate-300" },
}

interface Props {
  topics: readonly TopicMastery[]
  overall: TopicMastery
  /** Correct/total per topic for the attempt just finished, shown beside the long-term numbers. */
  attempt?: Record<string, { correct: number; total: number }>
}

export default function SocialStudiesMasteryPanel({ topics, overall, attempt }: Props) {
  const studyNext = [
    ...topics.filter((topic) => topic.level === "needs-review").sort((a, b) => a.accuracy - b.accuracy),
    ...topics.filter((topic) => topic.level === "not-started"),
  ].slice(0, 3)

  return (
    <Card className="rounded-3xl border-indigo-200 bg-white p-6 text-left shadow-lg sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Topic mastery</h2>
          <p className="mt-1 text-sm text-slate-600">
            A question counts as known when Aden&apos;s latest answer to it was right. Keep practicing until every topic is green.
          </p>
        </div>
        <div className="flex-none rounded-2xl bg-indigo-50 px-5 py-3 text-center">
          <p className="text-[10px] font-black uppercase tracking-wide text-indigo-600">Whole quiz bank</p>
          <p className="text-3xl font-black text-indigo-800">{overall.mastery}%</p>
          <p className="text-xs font-semibold text-indigo-700">{overall.known} of {overall.total} known · {overall.seen} seen</p>
        </div>
      </div>

      {studyNext.length > 0 && overall.seen > 0 && (
        <p role="status" className="mt-5 rounded-2xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
          Study next: {studyNext.map((topic) => topic.topic).join(" • ")}
        </p>
      )}

      <ul className="mt-5 space-y-4">
        {topics.map((topic) => {
          const level = LEVELS[topic.level]
          const thisTry = attempt?.[topic.topic]
          return (
            <li key={topic.topic} data-topic={topic.topic}>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="font-bold text-slate-900">{topic.topic}</span>
                <span className="flex items-center gap-2 text-xs font-bold">
                  {thisTry && <span className="text-slate-600">This try: {thisTry.correct}/{thisTry.total}</span>}
                  <span className={`rounded-full px-2.5 py-1 ${level.chip}`}>{level.label}</span>
                </span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label={`${topic.topic} mastery`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={topic.mastery}>
                <div className={`h-full rounded-full ${level.bar}`} style={{ width: `${topic.mastery}%` }} />
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {topic.seen === 0
                  ? `${topic.total} questions, none seen yet`
                  : `${topic.known} of ${topic.total} known · ${topic.seen} seen · ${topic.accuracy}% right on seen questions`}
              </p>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
