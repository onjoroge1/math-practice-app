"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Clock3, Mic, MicOff, Play, RotateCcw, Square } from "lucide-react"
import {
  MIN_SCALED_SECONDS,
  READING_PASSAGES,
  READING_SECONDS,
  alignTranscript,
  currentBenchmark,
  loadReadingHistory,
  normalizeTranscript,
  saveReadingResult,
  scoreReading,
  tokenizePassage,
  wordsCorrectPerMinute,
  type ReadingPassage,
  type ReadingResult,
  type WordStatus,
} from "@/lib/reading-fluency"

// The Web Speech API is not in TypeScript's DOM types; declare what we use.
interface RecognitionAlternative { transcript: string }
interface RecognitionResult { isFinal: boolean; 0: RecognitionAlternative }
interface RecognitionEvent { results: ArrayLike<RecognitionResult> }
interface RecognitionErrorEvent { error: string }
interface Recognition {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  onstart: (() => void) | null
  onresult: ((e: RecognitionEvent) => void) | null
  onerror: ((e: RecognitionErrorEvent) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}
type RecognitionCtor = new () => Recognition

function getRecognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

type Phase = "choose" | "ready" | "starting" | "running" | "finishing" | "pick-end" | "results"
type Mode = "listen" | "grown-up"

function formatTime(seconds: number) {
  const s = Math.max(0, Math.ceil(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

export default function ReadingFluencyPage() {
  const router = useRouter()
  const [phase, setPhaseState] = useState<Phase>("choose")
  const phaseRef = useRef<Phase>("choose")
  const setPhase = useCallback((next: Phase) => {
    phaseRef.current = next
    setPhaseState(next)
  }, [])
  const [mode, setMode] = useState<Mode>("listen")
  const [speechSupported, setSpeechSupported] = useState(true)
  const [passage, setPassage] = useState<ReadingPassage | null>(null)
  const [heard, setHeard] = useState<string[]>([])
  const [manualStatuses, setManualStatuses] = useState<WordStatus[]>([])
  const [finalStatuses, setFinalStatuses] = useState<WordStatus[]>([])
  const [timeLeft, setTimeLeft] = useState(READING_SECONDS)
  const [error, setError] = useState("")
  const [history, setHistory] = useState<ReadingResult[]>([])
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [readSeconds, setReadSeconds] = useState(READING_SECONDS)

  const recognitionRef = useRef<Recognition | null>(null)
  const committedRef = useRef<string[]>([]) // words from recognizer sessions that already ended
  const sessionWordsRef = useRef<string[]>([]) // words (final + interim) of the live session
  const activeRef = useRef(false) // keep restarting the recognizer while true
  const endAtRef = useRef(0)
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([])

  const benchmark = currentBenchmark()
  const words = useMemo(() => (passage ? tokenizePassage(passage.text) : []), [passage])

  useEffect(() => {
    // Read browser-only state after mount so server and client render the same markup.
    const supported = getRecognitionCtor() !== null
    setSpeechSupported(supported)
    if (!supported) setMode("grown-up")
    setHistory(loadReadingHistory())
    return () => {
      activeRef.current = false
      recognitionRef.current?.abort()
    }
  }, [])

  const liveAlignment = useMemo(() => alignTranscript(words, heard), [words, heard])

  const displayStatuses: WordStatus[] =
    phase === "results" || phase === "pick-end"
      ? finalStatuses
      : mode === "grown-up"
        ? manualStatuses
        : liveAlignment.statuses
  const currentIndex = phase === "running" && mode === "listen" ? liveAlignment.position : -1
  const score = scoreReading(displayStatuses)

  // Keep the word being read in view.
  useEffect(() => {
    if (currentIndex < 0) return
    wordRefs.current[currentIndex]?.scrollIntoView({ behavior: "smooth", block: "center" })
  }, [currentIndex])

  const publishHeard = useCallback(() => {
    setHeard([...committedRef.current, ...sessionWordsRef.current])
  }, [])

  function choosePassage(p: ReadingPassage) {
    setPassage(p)
    resetRun(p)
    setPhase("ready")
  }

  function resetRun(p: ReadingPassage | null = passage) {
    activeRef.current = false
    recognitionRef.current?.abort()
    recognitionRef.current = null
    committedRef.current = []
    sessionWordsRef.current = []
    wordRefs.current = []
    setHeard([])
    setManualStatuses(p ? tokenizePassage(p.text).map(() => "unread") : [])
    setFinalStatuses([])
    setTimeLeft(READING_SECONDS)
    setReadSeconds(READING_SECONDS)
    setError("")
    setSavedAt(null)
  }

  function beginTimer() {
    endAtRef.current = Date.now() + READING_SECONDS * 1000
    setTimeLeft(READING_SECONDS)
    setPhase("running")
  }

  function startRecognizer() {
    const Ctor = getRecognitionCtor()
    if (!Ctor) return
    const rec = new Ctor()
    rec.lang = "en-US"
    rec.continuous = true
    rec.interimResults = true
    rec.maxAlternatives = 1
    sessionWordsRef.current = []

    rec.onstart = () => {
      // The clock starts once the microphone is actually listening.
      if (phaseRef.current === "starting") beginTimer()
    }
    rec.onresult = (event) => {
      const parts: string[] = []
      for (let i = 0; i < event.results.length; i++) parts.push(event.results[i][0].transcript)
      sessionWordsRef.current = normalizeTranscript(parts.join(" "))
      publishHeard()
    }
    rec.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        activeRef.current = false
        setError("The microphone is blocked. Allow microphone access for this site, or switch to grown-up scoring.")
        setPhase("ready")
      } else if (event.error === "network") {
        setError("Speech listening needs an internet connection. Check the connection or switch to grown-up scoring.")
      }
      // "no-speech" and "aborted" just end the session; onend restarts it.
    }
    rec.onend = () => {
      committedRef.current = [...committedRef.current, ...sessionWordsRef.current]
      sessionWordsRef.current = []
      if (activeRef.current) {
        // Browsers end a listening session after a pause; pick straight back up.
        try {
          startRecognizer()
        } catch {
          /* ignore — the timer still ends the read */
        }
      } else {
        recognitionRef.current = null
        publishHeard()
        if (phaseRef.current === "finishing") setPhase("results")
      }
    }

    recognitionRef.current = rec
    rec.start()
  }

  function start() {
    if (!passage) return
    resetRun()
    if (mode === "listen") {
      activeRef.current = true
      setPhase("starting")
      try {
        startRecognizer()
      } catch {
        activeRef.current = false
        setError("Could not start listening. Try again, or switch to grown-up scoring.")
        setPhase("ready")
      }
    } else {
      beginTimer()
    }
  }

  const finishListening = useCallback(() => {
    activeRef.current = false
    setPhase("finishing")
    const rec = recognitionRef.current
    if (!rec) {
      setPhase("results")
      return
    }
    // Give the recognizer a moment to turn its last guess into a final result.
    rec.stop()
    window.setTimeout(() => {
      if (recognitionRef.current === rec) {
        rec.abort()
        recognitionRef.current = null
      }
      if (phaseRef.current === "finishing") setPhase("results")
    }, 1500)
  }, [setPhase])

  const stopEarly = useCallback(() => {
    const left = Math.max(0, (endAtRef.current - Date.now()) / 1000)
    setReadSeconds(Math.round(READING_SECONDS - left))
    if (mode === "listen") finishListening()
    else setPhase("pick-end")
  }, [finishListening, mode, setPhase])

  // Countdown.
  useEffect(() => {
    if (phase !== "running") return
    const timer = window.setInterval(() => {
      const left = (endAtRef.current - Date.now()) / 1000
      setTimeLeft(Math.max(0, left))
      if (left <= 0) {
        window.clearInterval(timer)
        stopEarly()
      }
    }, 200)
    return () => window.clearInterval(timer)
  }, [phase, stopEarly])

  // Freeze the live alignment once listening is fully done.
  useEffect(() => {
    if (phase !== "results" || mode !== "listen" || finalStatuses.length > 0) return
    setFinalStatuses(alignTranscript(words, heard).statuses)
  }, [phase, mode, finalStatuses.length, words, heard])

  // Save once results are in, and again whenever a grown-up corrects a word.
  useEffect(() => {
    if (phase !== "results" || !passage || finalStatuses.length === 0) return
    const s = scoreReading(finalStatuses)
    const completedAt = savedAt ?? new Date().toISOString()
    const result: ReadingResult = {
      passageId: passage.id,
      passageTitle: passage.title,
      wcpm: wordsCorrectPerMinute(s.wordsCorrect, readSeconds),
      wordsCorrect: s.wordsCorrect,
      seconds: readSeconds,
      errors: s.errors,
      accuracy: s.accuracy,
      completedAt,
    }
    saveReadingResult(result)
    if (!savedAt) setSavedAt(completedAt)
    setHistory(loadReadingHistory())
  }, [phase, passage, finalStatuses, savedAt, readSeconds])

  function tapWord(index: number) {
    if (phase === "running" && mode === "grown-up") {
      // While Amir reads, the grown-up taps words he misses.
      setManualStatuses((current) => current.map((s, i) => (i === index ? (s === "missed" ? "unread" : "missed") : s)))
    } else if (phase === "pick-end") {
      // Everything up to the last word read counts as correct unless marked missed.
      setFinalStatuses(manualStatuses.map((s, i) => (i <= index ? (s === "missed" ? "missed" : "correct") : "unread")))
      setPhase("results")
    } else if (phase === "results") {
      // Grown-up fix: cycle correct → missed → not read → correct.
      setFinalStatuses((current) =>
        current.map((s, i) => {
          if (i !== index) return s
          if (s === "correct") return "missed"
          if (s === "missed") return "unread"
          return "correct"
        }),
      )
    }
  }

  const wordsClickable = (phase === "running" && mode === "grown-up") || phase === "pick-end" || phase === "results"
  const wcpm = wordsCorrectPerMinute(score.wordsCorrect, readSeconds)
  const metGoal = wcpm >= benchmark.target

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-50 px-3 py-5 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <header className="bg-gradient-to-r from-sky-600 to-indigo-600 px-5 py-5 text-white sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">Grade 2 • One-minute read</p>
              <h1 className="mt-1 text-3xl font-black sm:text-4xl">📖 Reading Fluency</h1>
              <p className="mt-1 text-sm font-medium text-white/90">
                Read out loud for one minute. Words turn <span className="rounded bg-green-200 px-1 text-green-900">green</span> when
                you read them right and <span className="rounded bg-red-200 px-1 text-red-900">red</span> when they&apos;re missed.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                resetRun()
                router.push("/topic-select")
              }}
              className="self-start rounded-xl border border-white/40 bg-white/10 px-4 py-2 text-sm font-bold hover:bg-white/20 sm:self-auto"
            >
              Back to topics
            </button>
          </div>
        </header>

        {phase === "choose" && (
          <section className="space-y-6 px-5 py-6 sm:px-8">
            <div className="rounded-2xl bg-indigo-50 p-4 text-slate-700">
              <strong className="text-slate-900">{benchmark.season} goal for Grade 2:</strong> about {benchmark.target} words
              correct in one minute.
            </div>
            <div>
              <h2 className="mb-3 text-xl font-bold text-slate-800">Pick a story to read</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {READING_PASSAGES.map((p) => {
                  const best = history.filter((r) => r.passageId === p.id).reduce((m, r) => Math.max(m, r.wcpm ?? r.wordsCorrect), 0)
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => choosePassage(p)}
                      className="flex items-center gap-4 rounded-2xl border-2 border-slate-200 bg-white p-4 text-left transition-all hover:scale-[1.02] hover:border-indigo-400 hover:shadow-md"
                    >
                      <span className="text-4xl" aria-hidden="true">{p.emoji}</span>
                      <span className="flex-1">
                        <span className="block text-lg font-bold text-slate-800">{p.title}</span>
                        <span className="block text-sm text-slate-500">
                          {best > 0 ? `Best: ${best} words a minute` : "Not read yet"}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
            {history.length > 0 && <HistoryList history={history} target={benchmark.target} />}
          </section>
        )}

        {phase !== "choose" && passage && (
          <>
            <section className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex items-center gap-2 ${phase === "running" && timeLeft <= 10 ? "text-red-600 motion-safe:animate-pulse" : "text-indigo-700"}`}
                    role="timer"
                    aria-label={`${formatTime(timeLeft)} remaining`}
                  >
                    <Clock3 className="h-7 w-7" aria-hidden="true" />
                    <span className="font-mono text-3xl font-black tabular-nums">{formatTime(timeLeft)}</span>
                  </div>
                  <div className="flex gap-2 text-sm font-bold" aria-live="polite">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-green-800">✓ {score.wordsCorrect}</span>
                    <span className="rounded-full bg-red-100 px-3 py-1 text-red-800">✗ {score.errors}</span>
                  </div>
                  {phase === "running" && mode === "listen" && (
                    <span className="flex items-center gap-1 text-sm font-semibold text-rose-600">
                      <Mic className="h-4 w-4 motion-safe:animate-pulse" aria-hidden="true" /> Listening…
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {phase === "ready" && (
                    <>
                      <button
                        type="button"
                        onClick={start}
                        className="inline-flex min-h-12 items-center rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white shadow-sm hover:bg-indigo-700"
                      >
                        <Play className="mr-2 h-5 w-5" aria-hidden="true" /> Start reading
                      </button>
                      <button
                        type="button"
                        onClick={() => setPhase("choose")}
                        className="min-h-12 rounded-xl border-2 border-slate-200 px-4 py-3 font-bold text-slate-600 hover:bg-slate-50"
                      >
                        Pick another story
                      </button>
                    </>
                  )}
                  {phase === "starting" && <span className="py-3 font-semibold text-slate-600">Turning on the microphone…</span>}
                  {phase === "running" && (
                    <button
                      type="button"
                      onClick={stopEarly}
                      className="inline-flex min-h-12 items-center rounded-xl border-2 border-slate-300 px-5 py-3 font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <Square className="mr-2 h-4 w-4" aria-hidden="true" /> Stop
                    </button>
                  )}
                  {phase === "finishing" && <span className="py-3 font-semibold text-slate-600">Counting your words…</span>}
                  {phase === "results" && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          resetRun()
                          setPhase("ready")
                        }}
                        className="inline-flex min-h-12 items-center rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white hover:bg-indigo-700"
                      >
                        <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" /> Read again
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          resetRun()
                          setPhase("choose")
                        }}
                        className="min-h-12 rounded-xl border-2 border-slate-200 px-4 py-3 font-bold text-slate-600 hover:bg-slate-50"
                      >
                        New story
                      </button>
                    </>
                  )}
                </div>
              </div>
            </section>

            <section className="space-y-4 px-5 py-6 sm:px-8">
              {phase === "ready" && (
                <div className="space-y-3 rounded-2xl bg-slate-50 p-4 text-slate-700">
                  <p>
                    <strong className="text-slate-900">How it works:</strong> press <em>Start reading</em> and read the story out
                    loud from the beginning. Keep going until the timer ends. If you get stuck on a word, skip it and keep reading.
                  </p>
                  <fieldset className="flex flex-wrap gap-2">
                    <legend className="sr-only">Scoring</legend>
                    <ModeButton
                      active={mode === "listen"}
                      disabled={!speechSupported}
                      onClick={() => setMode("listen")}
                      icon={<Mic className="h-4 w-4" aria-hidden="true" />}
                      label="The app listens"
                    />
                    <ModeButton
                      active={mode === "grown-up"}
                      onClick={() => setMode("grown-up")}
                      icon={<MicOff className="h-4 w-4" aria-hidden="true" />}
                      label="A grown-up scores"
                    />
                  </fieldset>
                  {!speechSupported && (
                    <p className="text-sm text-amber-700">
                      This browser can&apos;t listen to speech. Use Chrome or Safari for automatic scoring, or let a grown-up score.
                    </p>
                  )}
                  {mode === "grown-up" && (
                    <p className="text-sm text-slate-600">
                      Grown-up: while Amir reads, tap any word he misses to mark it red. When time is up, tap the last word he read.
                    </p>
                  )}
                  {mode === "listen" && (
                    <p className="text-sm text-slate-600">
                      The browser will ask to use the microphone. Read in a quiet room, in a clear voice.
                    </p>
                  )}
                </div>
              )}

              {error && (
                <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
                  {error}
                </div>
              )}

              {phase === "pick-end" && (
                <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 font-semibold text-amber-900">
                  Time! Grown-up: tap the last word Amir read.
                </div>
              )}

              {phase === "results" && (
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className={`rounded-2xl p-5 text-center ${metGoal ? "bg-green-100" : "bg-indigo-50"}`}>
                    <div className="text-5xl font-black text-slate-900">{wcpm}</div>
                    <div className="mt-1 font-semibold text-slate-700">words correct per minute</div>
                    {readSeconds < READING_SECONDS && (
                      <div className="mt-1 text-xs text-slate-500">
                        {readSeconds < MIN_SCALED_SECONDS
                          ? `Stopped after ${readSeconds} seconds — read the full minute for a real score`
                          : `${score.wordsCorrect} words in ${readSeconds} seconds`}
                      </div>
                    )}
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-5 text-center">
                    <div className="text-3xl font-black text-red-600">{score.errors}</div>
                    <div className="mt-1 font-semibold text-slate-700">missed words</div>
                    <div className="mt-2 text-sm text-slate-500">{score.accuracy}% accurate</div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-5 text-center">
                    <div className="text-3xl">{metGoal ? "🌟" : "💪"}</div>
                    <div className="mt-1 font-semibold text-slate-700">
                      {metGoal
                        ? `You beat the ${benchmark.season.toLowerCase()} goal of ${benchmark.target}!`
                        : `${benchmark.target - wcpm} more to reach the ${benchmark.season.toLowerCase()} goal of ${benchmark.target}`}
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 sm:col-span-3">
                    Grown-up check: the listener can mishear. Tap a word to change it (green → red → not read).
                  </p>
                </div>
              )}

              <article
                aria-label={passage.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"
              >
                <h2 className="mb-4 text-2xl font-black text-slate-800">
                  {passage.emoji} {passage.title}
                </h2>
                <p className="text-2xl leading-[2.4] text-slate-800 sm:text-3xl sm:leading-[2.4]">
                  {words.map((word, i) => {
                    const status = displayStatuses[i] ?? "unread"
                    const isCurrent = i === currentIndex
                    const cls =
                      status === "correct"
                        ? "bg-green-200 text-green-950"
                        : status === "missed"
                          ? "bg-red-200 text-red-950 line-through decoration-red-500/60"
                          : isCurrent
                            ? "bg-yellow-100 underline decoration-yellow-500 decoration-4 underline-offset-8"
                            : ""
                    return (
                      <span key={i}>
                        <span
                          ref={(el) => {
                            wordRefs.current[i] = el
                          }}
                          role={wordsClickable ? "button" : undefined}
                          tabIndex={wordsClickable ? 0 : undefined}
                          onClick={wordsClickable ? () => tapWord(i) : undefined}
                          onKeyDown={
                            wordsClickable
                              ? (e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault()
                                    tapWord(i)
                                  }
                                }
                              : undefined
                          }
                          className={`rounded-md px-1 transition-colors duration-200 ${cls} ${wordsClickable ? "cursor-pointer hover:ring-2 hover:ring-indigo-300" : ""}`}
                        >
                          {word}
                        </span>{" "}
                      </span>
                    )
                  })}
                </p>
              </article>
            </section>
          </>
        )}
      </div>
    </main>
  )
}

function ModeButton({
  active,
  disabled,
  onClick,
  icon,
  label,
}: {
  active: boolean
  disabled?: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
      }`}
    >
      {icon} {label}
    </button>
  )
}

function HistoryList({ history, target }: { history: ReadingResult[]; target: number }) {
  return (
    <div>
      <h2 className="mb-3 text-xl font-bold text-slate-800">Recent reads</h2>
      <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-200">
        {history.slice(0, 8).map((r) => (
          <li key={r.completedAt} className="flex items-center justify-between gap-3 px-4 py-3">
            <span>
              <span className="block font-semibold text-slate-800">{r.passageTitle}</span>
              <span className="block text-xs text-slate-500">
                {new Date(r.completedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })} · {r.errors} missed ·{" "}
                {r.accuracy}% accurate
              </span>
            </span>
            <span className={`text-2xl font-black ${(r.wcpm ?? r.wordsCorrect) >= target ? "text-green-600" : "text-indigo-700"}`}>
              {r.wcpm ?? r.wordsCorrect}
              <span className="ml-1 text-xs font-semibold text-slate-500">wcpm</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
