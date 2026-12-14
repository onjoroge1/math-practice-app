/**
 * Per-question history for social studies tests, rolled up into topic mastery.
 * A question counts as "known" when Aden's most recent answer to it was correct.
 */
export interface QuestionHistory {
  seen: number
  correct: number
  lastCorrect: boolean
}

export type SocialStudiesMasteryStore = Record<string, QuestionHistory>

export type MasteryLevel = "not-started" | "needs-review" | "getting-there" | "strong"

export interface TopicMastery {
  topic: string
  /** Questions in the bank for this topic. */
  total: number
  /** Questions Aden has answered at least once. */
  seen: number
  /** Seen questions whose latest answer was correct. */
  known: number
  /** known / seen, as a percent (0 when nothing has been seen). */
  accuracy: number
  /** known / total, as a percent: how much of the topic Aden has proven he knows. */
  mastery: number
  level: MasteryLevel
}

const storageKey = (studentId: string) => `social-studies:mastery:v1:${studentId}`

export function getSocialStudiesMastery(studentId: string): SocialStudiesMasteryStore {
  if (typeof window === "undefined") return {}
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey(studentId)) || "{}") as SocialStudiesMasteryStore
    return parsed && typeof parsed === "object" ? parsed : {}
  } catch {
    return {}
  }
}

export function recordSocialStudiesAnswers(studentId: string, results: readonly { id: string; correct: boolean }[]): SocialStudiesMasteryStore {
  const store = getSocialStudiesMastery(studentId)
  for (const { id, correct } of results) {
    const previous = store[id]
    store[id] = {
      seen: (previous?.seen ?? 0) + 1,
      correct: (previous?.correct ?? 0) + (correct ? 1 : 0),
      lastCorrect: correct,
    }
  }
  try {
    localStorage.setItem(storageKey(studentId), JSON.stringify(store))
  } catch {
    // Storage failure only loses the mastery chart; the score is saved separately.
  }
  return store
}

const percent = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0)

function levelFor(seen: number, total: number, accuracy: number): MasteryLevel {
  if (seen === 0) return "not-started"
  if (accuracy < 70) return "needs-review"
  // "Strong" needs both accuracy and enough of the topic covered to trust it.
  if (accuracy >= 85 && seen >= Math.ceil(total / 2)) return "strong"
  return "getting-there"
}

function rollUp(topic: string, questions: readonly { id: string }[], store: SocialStudiesMasteryStore): TopicMastery {
  const total = questions.length
  const seenQuestions = questions.filter((question) => (store[question.id]?.seen ?? 0) > 0)
  const seen = seenQuestions.length
  const known = seenQuestions.filter((question) => store[question.id].lastCorrect).length
  const accuracy = percent(known, seen)
  return { topic, total, seen, known, accuracy, mastery: percent(known, total), level: levelFor(seen, total, accuracy) }
}

/** Mastery for each topic (in bank order) plus an overall roll-up for the whole question bank. */
export function summarizeSocialStudiesMastery(
  questions: readonly { id: string; skill: string }[],
  store: SocialStudiesMasteryStore,
): { topics: TopicMastery[]; overall: TopicMastery } {
  const byTopic = new Map<string, { id: string }[]>()
  for (const question of questions) {
    const list = byTopic.get(question.skill) ?? []
    list.push(question)
    byTopic.set(question.skill, list)
  }
  return {
    topics: [...byTopic].map(([topic, list]) => rollUp(topic, list, store)),
    overall: rollUp("Overall", questions, store),
  }
}
