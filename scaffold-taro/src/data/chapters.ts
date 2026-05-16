// Chapter content. Same shape as ../../../schemas/chapter.schema.json.
// During Phase 0 you fill this in by hand (with AI help). Pages auto-render.

export interface NoteCard {
  type: 'insight' | 'data' | 'case' | 'framework' | 'warning' | 'quote'
  title: string
  body: string
}

export interface QuizOption { t: string; correct: boolean }
export interface QuizDef {
  q: string
  options: QuizOption[]
  why: string
}

export interface TwistDef {
  hook: string
  body: string
  quiz: QuizDef
}

export interface LinkSim {
  sim: string
  scenario?: string
}

export interface Chapter {
  id: number
  part?: string
  title: string
  title_en?: string
  oneLine: string
  duration?: string
  difficulty?: 1 | 2 | 3 | 4 | 5
  notes: NoteCard[]
  twist: TwistDef
  linkSim?: LinkSim
  related?: number[]
}

export const CHAPTERS: Chapter[] = [
  // EXAMPLE — replace with your book's chapters. See schemas/examples/chapter.example.json.
]

export const NOTE_TYPES = {
  insight:   { icon: '💡', label: '核心洞察' },
  data:      { icon: '📊', label: '关键数据' },
  case:      { icon: '📜', label: '历史案例' },
  framework: { icon: '🧭', label: '框架结构' },
  warning:   { icon: '⚠️', label: '警示风险' },
  quote:     { icon: '💬', label: '作者金句' }
} as const
