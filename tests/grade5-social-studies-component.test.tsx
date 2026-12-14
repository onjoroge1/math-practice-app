import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import Grade5SocialStudiesTest from "@/components/grade5-social-studies-test"
import { prepareSocialStudiesQuestionsByIds, prepareSocialStudiesTestQuestions } from "@/lib/grade5-social-studies"
import { getSocialStudiesMastery } from "@/lib/social-studies-mastery"
import { getAllSocialStudiesProgress } from "@/lib/social-studies-progress"

const mocks = vi.hoisted(() => ({
  push: vi.fn(),
  replace: vi.fn(),
  saveDrillResult: vi.fn(),
  trackDrillStarted: vi.fn(),
  trackDrillCompleted: vi.fn(),
}))

const router = { push: mocks.push, replace: mocks.replace }

vi.mock("next/navigation", () => ({ useRouter: () => router }))
vi.mock("@/lib/drill-results", () => ({ saveDrillResult: mocks.saveDrillResult }))
vi.mock("@/lib/analytics", () => ({
  trackDrillStarted: mocks.trackDrillStarted,
  trackDrillCompleted: mocks.trackDrillCompleted,
}))

beforeEach(() => {
  localStorage.clear()
  vi.clearAllMocks()
  vi.stubGlobal("scrollTo", vi.fn())
  localStorage.setItem("currentStudentId", "aden-row")
  localStorage.setItem("currentStudentGrade", "5")
  localStorage.setItem("currentStudentName", "Aden")
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("Grade 5 Social Studies test runner", () => {
  it("completes Chapter 7, saves the score, and displays answer review", async () => {
    const questions = prepareSocialStudiesTestQuestions("chapter-7")
    render(<Grade5SocialStudiesTest testId="chapter-7" />)

    fireEvent.click(await screen.findByRole("button", { name: /Start practice test/i }))

    for (let index = 0; index < questions.length; index += 1) {
      const answerButtons = screen.getAllByRole("button").filter((button) => button.hasAttribute("aria-pressed"))
      fireEvent.click(answerButtons[questions[index].answer])
      fireEvent.click(screen.getByRole("button", { name: index === questions.length - 1 ? "Submit test" : /Next/i }))
    }

    expect(await screen.findByText("100%")).toBeInTheDocument()
    expect(screen.getByText(/Perfect score/i)).toBeInTheDocument()
    expect(getAllSocialStudiesProgress("aden-row")["chapter-7"]).toMatchObject({ best: 100, last: 100, attempts: 1 })
    expect(mocks.saveDrillResult).toHaveBeenCalledTimes(1)
    expect(mocks.saveDrillResult).toHaveBeenCalledWith(
      expect.objectContaining({ topic: "Social Studies: Chapter 7", correct: 25, total: 25, accuracy: 100 }),
      expect.any(Number),
    )
    expect(mocks.trackDrillCompleted).toHaveBeenCalledTimes(1)
  })

  it("runs a 25-question random Chapter 9 attempt and resumes the same draw after a reload", async () => {
    const first = render(<Grade5SocialStudiesTest testId="chapter-9" />)
    expect(await screen.findByText(/picked at random from a bank of/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /Start practice test/i }))
    expect(await screen.findByText("Question 1 of 25")).toBeInTheDocument()

    const draft = JSON.parse(localStorage.getItem("social-studies:draft:v1:aden-row:chapter-9") || "null")
    expect(draft.questionIds).toHaveLength(25)
    const questions = prepareSocialStudiesQuestionsByIds("chapter-9", draft.questionIds, draft.seed)

    const pick = () => screen.getAllByRole("button").filter((button) => button.hasAttribute("aria-pressed"))
    fireEvent.click(pick()[questions[0].answer])
    fireEvent.click(screen.getByRole("button", { name: /Next/i }))
    expect(screen.getByRole("heading", { name: questions[1].prompt })).toBeInTheDocument()

    // Leave and come back: the same questions, letters, and answers return.
    first.unmount()
    render(<Grade5SocialStudiesTest testId="chapter-9" />)
    expect(await screen.findByText(/Continuing where you left off/i)).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: questions[1].prompt })).toBeInTheDocument()

    for (let index = 1; index < questions.length; index += 1) {
      fireEvent.click(pick()[questions[index].answer])
      fireEvent.click(screen.getByRole("button", { name: index === questions.length - 1 ? "Submit test" : /Next/i }))
    }

    expect(await screen.findByText("100%")).toBeInTheDocument()
    expect(screen.getByText("25 of 25 correct")).toBeInTheDocument()
    expect(getAllSocialStudiesProgress("aden-row")["chapter-9"]).toMatchObject({ best: 100, attempts: 1 })
  })

  it("redirects a Grade 2 profile away from Aden's exam prep", async () => {
    localStorage.setItem("currentStudentGrade", "2")
    render(<Grade5SocialStudiesTest testId="chapter-7" />)

    await waitFor(() => expect(mocks.replace).toHaveBeenCalledWith("/topic-select"))
    expect(screen.queryByText(/Ready for 25 questions/i)).not.toBeInTheDocument()
  })

  it("runs a 20-question Roaring Twenties try and reports topic mastery", async () => {
    render(<Grade5SocialStudiesTest testId="roaring-twenties" />)

    expect(await screen.findByText(/Ready for 20 questions/i)).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Topic mastery" })).toBeInTheDocument()
    expect(screen.getAllByText("Not seen yet")).toHaveLength(10)
    fireEvent.click(screen.getByRole("button", { name: /Start practice test/i }))

    const draft = () => JSON.parse(localStorage.getItem("social-studies:draft:v1:aden-row:roaring-twenties")!) as { questionIds: string[]; seed: string }
    const { questionIds, seed } = draft()
    const questions = prepareSocialStudiesQuestionsByIds("roaring-twenties", questionIds, seed)
    expect(questions).toHaveLength(20)

    // Miss the first question on purpose, then answer the rest correctly.
    for (let index = 0; index < questions.length; index += 1) {
      const answerButtons = screen.getAllByRole("button").filter((button) => button.hasAttribute("aria-pressed"))
      const choice = index === 0 ? (questions[0].answer + 1) % 4 : questions[index].answer
      expect(screen.queryByText(questions[index].skill)).not.toBeInTheDocument()
      fireEvent.click(answerButtons[choice])
      fireEvent.click(screen.getByRole("button", { name: index === questions.length - 1 ? "Submit test" : "Next" }))
    }

    expect(await screen.findByText("95%")).toBeInTheDocument()
    expect(screen.getByText("19 of 20 correct")).toBeInTheDocument()
    expect(screen.getByText(/19 of \d+ known · 20 seen/)).toBeInTheDocument()
    expect(screen.getAllByText(/This try: \d+\/\d+/).length).toBeGreaterThan(0)

    const store = getSocialStudiesMastery("aden-row")
    expect(Object.keys(store)).toHaveLength(20)
    expect(store[questions[0].id]).toEqual({ seen: 1, correct: 0, lastCorrect: false })
    expect(store[questions[1].id]).toEqual({ seen: 1, correct: 1, lastCorrect: true })
    expect(getAllSocialStudiesProgress("aden-row")["roaring-twenties"]).toMatchObject({ best: 95, attempts: 1 })
  })
})
