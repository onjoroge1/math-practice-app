import { describe, expect, it } from "vitest"
import {
  READING_PASSAGES,
  alignTranscript,
  normalizeTranscript,
  normalizeWord,
  scoreReading,
  tokenizePassage,
  wordsCorrectPerMinute,
  wordsMatch,
} from "@/lib/reading-fluency"

const passage = tokenizePassage("Sam had a red kite with a long blue tail. On a windy day, he took it to the big hill.")
const heard = (text: string) => normalizeTranscript(text)

describe("passages", () => {
  it("are each long enough that a strong Grade 2 reader cannot finish in a minute", () => {
    for (const p of READING_PASSAGES) expect(tokenizePassage(p.text).length).toBeGreaterThanOrEqual(180)
  })
})

describe("normalizeWord / wordsMatch", () => {
  it("strips punctuation and case", () => {
    expect(normalizeWord("Tail.")).toBe("tail")
    expect(normalizeWord("“Let's")).toBe("let's")
    expect(normalizeWord("2")).toBe("two")
  })

  it("accepts sound-alikes and dropped endings, rejects different words", () => {
    expect(wordsMatch("two", "too")).toBe(true)
    expect(wordsMatch("tail", "tale")).toBe(true)
    expect(wordsMatch("beavers", "beaver")).toBe(true)
    expect(wordsMatch("let's", "lets")).toBe(true)
    expect(wordsMatch("kite", "cat")).toBe(false)
    expect(wordsMatch("hill", "hall")).toBe(false)
    expect(wordsMatch("string", "sting")).toBe(false)
  })
})

describe("alignTranscript", () => {
  it("marks words read in order as correct and tracks position", () => {
    const { statuses, position } = alignTranscript(passage, heard("Sam had a red kite"))
    expect(statuses.slice(0, 5)).toEqual(["correct", "correct", "correct", "correct", "correct"])
    expect(statuses[5]).toBe("unread")
    expect(position).toBe(5)
  })

  it("marks skipped words as missed", () => {
    const { statuses } = alignTranscript(passage, heard("Sam had a kite with"))
    expect(statuses[3]).toBe("missed") // "red"
    expect(statuses[4]).toBe("correct")
    expect(statuses[5]).toBe("correct")
  })

  it("marks a misread word as missed when the reader carries on", () => {
    const misread = alignTranscript(passage, heard("Sam had a red cat with a"))
    expect(misread.statuses[4]).toBe("missed")
    expect(misread.statuses[5]).toBe("correct")
  })

  it("ignores filler and repeated words", () => {
    const { statuses, position } = alignTranscript(passage, heard("Sam um had had a red"))
    expect(statuses.slice(0, 4)).toEqual(["correct", "correct", "correct", "correct"])
    expect(position).toBe(4)
  })

  it("does not jump ahead on common words when reading straight through", () => {
    const { statuses } = alignTranscript(passage, heard("Sam had a red kite with a long blue tail on a windy day he took it to"))
    expect(statuses.filter((s) => s === "missed")).toHaveLength(0)
  })
})

describe("scoreReading", () => {
  it("counts correct words, errors and accuracy", () => {
    expect(scoreReading(["correct", "correct", "missed", "correct", "unread"])).toEqual({
      wordsCorrect: 3,
      wordsAttempted: 4,
      errors: 1,
      accuracy: 75,
    })
  })
})

describe("wordsCorrectPerMinute", () => {
  it("is the word count for a full minute and scales shorter reads", () => {
    expect(wordsCorrectPerMinute(85, 60)).toBe(85)
    expect(wordsCorrectPerMinute(45, 30)).toBe(90)
  })

  it("does not scale a read stopped after a few seconds", () => {
    expect(wordsCorrectPerMinute(10, 2)).toBe(10)
    expect(wordsCorrectPerMinute(0, 0)).toBe(0)
  })
})
