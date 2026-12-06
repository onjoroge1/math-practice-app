// Oral reading fluency (words correct per minute) for Grade 2.
//
// The student reads a passage aloud for one minute. The browser's speech
// recognizer turns what it hears into text, and `alignTranscript` lines that
// text up against the passage so each word can be marked correct (green) or
// missed (red) as the student goes.

export const READING_SECONDS = 60

export interface ReadingPassage {
  id: string
  title: string
  emoji: string
  text: string
}

/** Original Grade 2 passages, each longer than a strong reader covers in a minute. */
export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: "lost-kite",
    title: "The Lost Kite",
    emoji: "🪁",
    text: `Sam had a red kite with a long blue tail. On a windy day, he took it to the big hill by his house. He ran fast and let the string go up and up. The kite flew high over the trees. It looked like a small bird in the sky. Then a strong gust of wind pulled hard on the string. The string slipped out of his hand! Sam watched his kite float away over the park. He felt sad, but he did not give up. He ran down the hill and looked behind every tree. He looked near the pond and under the slide. At last he saw a flash of red in an old oak tree. His kite was stuck on a high branch. Sam asked his dad for help. Dad got a tall ladder from the shed. He climbed up slowly and reached for the kite. He pulled it free and handed it to Sam. The tail was a little torn, but the kite was fine. Sam smiled and gave his dad a big hug. The next time he flew his kite, he held the string with both hands.`,
  },
  {
    id: "garden-surprise",
    title: "The Garden Surprise",
    emoji: "🌻",
    text: `Mia and her grandma planted a garden in the spring. They dug small holes in the dirt and dropped in seeds. Some seeds were tiny and black. Some were big and white. Mia did not know what would grow. Every morning she gave the garden a drink of water. She pulled out the weeds and chased away the hungry birds. After two weeks, little green shoots popped out of the ground. Mia was so happy! She checked on them every day after school. The plants grew taller and taller. Soon some of them were taller than Mia. One day she saw a big yellow flower at the top of a plant. It was a sunflower! Its face turned to follow the sun across the sky. Other plants had red tomatoes and long green beans. Grandma showed Mia how to pick the beans without hurting the plant. That night they made a salad with food from their own garden. Mia said it was the best salad she had ever eaten. Grandma laughed and said that food tastes better when you grow it yourself.`,
  },
  {
    id: "rainy-day-fort",
    title: "The Rainy Day Fort",
    emoji: "🏰",
    text: `It was raining hard, so Leo and his sister Zoe could not play outside. They felt bored and did not know what to do. Then Zoe had a great idea. "Let's build a fort!" she said. They pulled the cushions off the couch and stood them up in a circle. Leo found two old sheets in the closet. They put the sheets over the top to make a roof. Zoe brought in a flashlight and some pillows. Leo grabbed a stack of books and a bag of crackers. They crawled inside and turned on the flashlight. The fort felt like a secret cave. They took turns reading stories out loud. Leo read a book about a brave knight. Zoe read a book about a dragon who was afraid of the dark. When the dog wanted to come in too, they let him squeeze inside. He curled up on a pillow and fell asleep. Soon Mom peeked inside and asked if there was room for one more. They all laughed and told her to come in. By the time the rain stopped, nobody wanted to leave the fort.`,
  },
  {
    id: "busy-beavers",
    title: "Busy Beavers",
    emoji: "🦫",
    text: `Beavers are animals that live near rivers and ponds. They have thick brown fur that keeps them warm in cold water. They have flat tails that look like paddles. Beavers use their tails to swim and to steer in the water. When a beaver is scared, it slaps its tail on the water. The loud sound warns other beavers to hide. Beavers have very strong front teeth. Their teeth never stop growing, so they must chew on wood to keep them short. A beaver can chew through a small tree in just a few minutes. Beavers use sticks, rocks, and mud to build dams across streams. The dam stops the water and makes a deep pond. In the middle of the pond, beavers build a home called a lodge. The door to the lodge is under the water. This keeps the beavers safe from foxes and other animals. Inside the lodge, it is dry and warm. Beaver families live together and work as a team. Young beavers stay with their parents for about two years. Then they leave to build homes of their own.`,
  },
  {
    id: "class-pet",
    title: "The Class Pet",
    emoji: "🐹",
    text: `Our class got a new pet hamster named Nugget. He is small and round with soft golden fur. Nugget lives in a cage near the window. He has a wheel, a tunnel, and a little wooden house. Every week, two kids get to be the pet helpers. This week it was my turn with my friend Ava. We gave Nugget fresh water and filled his bowl with seeds. We put clean bedding in his cage. Nugget likes to stuff food in his cheeks until they puff out. Then he carries it to his house to eat later. Ava thinks he looks funny when his cheeks are full. Nugget sleeps most of the day. At night he wakes up and runs on his wheel. Our teacher says hamsters are busy when it is dark. On Friday, someone has to take Nugget home for the weekend. I asked my mom if he could come to our house. She said yes! I made a list of everything he needs. I cannot wait to show my little brother how to hold him gently. Nugget will be the best weekend guest ever!`,
  },
]

export function getReadingPassage(id: string): ReadingPassage | undefined {
  return READING_PASSAGES.find((p) => p.id === id)
}

/** The passage split into display tokens (keeps punctuation for showing). */
export function tokenizePassage(text: string): string[] {
  return text.split(/\s+/).filter(Boolean)
}

const NUMBER_WORDS: Record<string, string> = {
  "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five",
  "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten",
  "11": "eleven", "12": "twelve", "20": "twenty", "100": "hundred",
  "1st": "first", "2nd": "second", "3rd": "third",
}

/** Lowercase, straighten quotes, strip punctuation, spell out small numbers. */
export function normalizeWord(word: string): string {
  const w = word
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[^a-z0-9']/g, "")
    .replace(/^'+|'+$/g, "")
  return NUMBER_WORDS[w] ?? w
}

/** Split recognizer output into normalized words. */
export function normalizeTranscript(transcript: string): string[] {
  return transcript
    .split(/[\s-]+/)
    .map(normalizeWord)
    .filter(Boolean)
}

// Words a recognizer routinely swaps for one another. Hearing any member of a
// group counts as reading any other member.
const SOUND_ALIKES: string[][] = [
  ["to", "too", "two"],
  ["there", "their", "they're"],
  ["for", "four"],
  ["one", "won"],
  ["no", "know"],
  ["new", "knew"],
  ["right", "write"],
  ["hear", "here"],
  ["see", "sea"],
  ["by", "buy", "bye"],
  ["its", "it's"],
  ["red", "read"],
  ["flower", "flour"],
  ["tail", "tale"],
  ["hole", "whole"],
  ["ate", "eight"],
  ["sun", "son"],
  ["mom", "mum"],
  ["okay", "ok"],
  ["a", "uh", "ah"],
]
const SOUND_ALIKE_GROUP = new Map<string, number>()
SOUND_ALIKES.forEach((group, i) => group.forEach((w) => SOUND_ALIKE_GROUP.set(w, i)))

/**
 * Does a heard word count as reading the expected passage word? Forgives
 * spelling-only differences the recognizer introduces (homophones, plural or
 * possessive s), but a different word — "sting" for "string" — is a miss.
 */
export function wordsMatch(expected: string, heard: string): boolean {
  if (!expected || !heard) return false
  if (expected === heard) return true
  const strip = (w: string) => w.replace(/'/g, "")
  if (strip(expected) === strip(heard)) return true
  const ge = SOUND_ALIKE_GROUP.get(expected)
  if (ge !== undefined && ge === SOUND_ALIKE_GROUP.get(heard)) return true
  // Plural / possessive endings the recognizer drops or adds.
  if (strip(expected).replace(/s$/, "") === strip(heard).replace(/s$/, "")) return true
  return false
}

export type WordStatus = "unread" | "correct" | "missed"

export interface Alignment {
  statuses: WordStatus[]
  /** Index of the next passage word the reader has not reached yet. */
  position: number
}

/** How far ahead to look for a heard word when the reader skips words. */
const SKIP_WINDOW = 4

/**
 * Line heard words up against the passage, left to right.
 *
 * - A heard word that matches the next passage word marks it correct.
 * - A heard word that matches a word a few places ahead marks the words in
 *   between missed (skipped) and the matched word correct.
 * - A heard word that matches nothing, followed by one that matches the word
 *   after next, means the next word was misread: it is marked missed.
 * - Anything else (repeats, "um", self-corrections) is ignored.
 *
 * Pure and cheap, so it is re-run on the whole transcript every time the
 * recognizer revises what it heard.
 */
export function alignTranscript(passageWords: string[], heard: string[]): Alignment {
  const expected = passageWords.map(normalizeWord)
  const statuses: WordStatus[] = expected.map(() => "unread")
  let p = 0

  for (let h = 0; h < heard.length && p < expected.length; h++) {
    const word = heard[h]
    if (wordsMatch(expected[p], word)) {
      statuses[p++] = "correct"
      continue
    }

    let jumped = false
    for (let k = 1; k <= SKIP_WINDOW && p + k < expected.length; k++) {
      if (wordsMatch(expected[p + k], word)) {
        // Only treat it as a skip when the next heard word continues from the
        // match; otherwise a common word ("the", "a") far ahead would make us
        // jump past words the reader is still about to say.
        const next = heard[h + 1]
        // While the reader is mid-sentence (no next word yet), wait before
        // marking several words as skipped.
        const continues =
          next === undefined ? k === 1 : p + k + 1 >= expected.length || wordsMatch(expected[p + k + 1], next)
        if (!continues && k > 1) break
        for (let s = p; s < p + k; s++) statuses[s] = "missed"
        statuses[p + k] = "correct"
        p = p + k + 1
        jumped = true
        break
      }
    }
    if (jumped) continue

    // Misread: this word stands in for expected[p] when the reader carries on
    // with expected[p + 1] right after it.
    const next = heard[h + 1]
    if (next !== undefined && p + 1 < expected.length && wordsMatch(expected[p + 1], next)) {
      statuses[p++] = "missed"
    }
    // Otherwise: an extra word — ignore it.
  }

  return { statuses, position: p }
}

export interface FluencyScore {
  /** Words read correctly in the minute (WCPM). */
  wordsCorrect: number
  /** Words reached, correct or not. */
  wordsAttempted: number
  errors: number
  accuracy: number
}

export function scoreReading(statuses: WordStatus[]): FluencyScore {
  let wordsCorrect = 0
  let errors = 0
  for (const s of statuses) {
    if (s === "correct") wordsCorrect++
    else if (s === "missed") errors++
  }
  const wordsAttempted = wordsCorrect + errors
  return {
    wordsCorrect,
    wordsAttempted,
    errors,
    accuracy: wordsAttempted === 0 ? 0 : Math.round((wordsCorrect / wordsAttempted) * 100),
  }
}

/**
 * Grade 2 words-correct-per-minute benchmarks (50th percentile, Hasbrouck &
 * Tindal 2017 oral reading fluency norms).
 */
export const GRADE2_WCPM_BENCHMARKS = [
  { season: "Fall", months: [7, 8, 9, 10], target: 72 },
  { season: "Winter", months: [11, 0, 1, 2], target: 89 },
  { season: "Spring", months: [3, 4, 5, 6], target: 100 },
] as const

export function currentBenchmark(date = new Date()) {
  const month = date.getMonth()
  return GRADE2_WCPM_BENCHMARKS.find((b) => (b.months as readonly number[]).includes(month)) ?? GRADE2_WCPM_BENCHMARKS[1]
}

/** Reads shorter than this are too short to scale up to a one-minute rate. */
export const MIN_SCALED_SECONDS = 20

/**
 * Words correct per minute. A read stopped early (but after at least
 * MIN_SCALED_SECONDS) is scaled to a one-minute rate; a very short read just
 * counts its words.
 */
export function wordsCorrectPerMinute(wordsCorrect: number, seconds: number): number {
  if (seconds >= READING_SECONDS || seconds < MIN_SCALED_SECONDS) return wordsCorrect
  return Math.round((wordsCorrect * 60) / seconds)
}

export interface ReadingResult {
  passageId: string
  passageTitle: string
  /** Words correct per minute. */
  wcpm: number
  wordsCorrect: number
  seconds: number
  errors: number
  accuracy: number
  completedAt: string
}

function historyKey() {
  const studentId = typeof window === "undefined" ? "guest" : localStorage.getItem("currentStudentId") || "guest"
  return `readingFluency_${studentId}`
}

export function loadReadingHistory(): ReadingResult[] {
  if (typeof window === "undefined") return []
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(historyKey()) || "[]")
    return Array.isArray(parsed) ? (parsed as ReadingResult[]) : []
  } catch {
    return []
  }
}

/** Save a result, replacing an earlier save of the same read (same completedAt). */
export function saveReadingResult(result: ReadingResult) {
  if (typeof window === "undefined") return
  try {
    const others = loadReadingHistory().filter((r) => r.completedAt !== result.completedAt)
    localStorage.setItem(historyKey(), JSON.stringify([result, ...others].slice(0, 100)))
  } catch {
    /* A full or blocked store must not hide the result screen. */
  }
}
