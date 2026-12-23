import type { ReactNode } from 'react'
import {
  BinaryIcon,
  ChartNoAxesColumnIncreasingIcon,
  EyeIcon,
  FileOutputIcon,
  FilePlus2Icon,
  FilmIcon,
  FolderOpenIcon,
  GaugeIcon,
  LanguagesIcon,
  PackageOpenIcon,
  ScalingIcon,
  ScissorsIcon,
  SlidersHorizontalIcon,
  WrapTextIcon,
} from 'lucide-react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Caret } from './Caret'

/** 手順のアイコン。見出しを読まずに狙って飛べるよう、同じ役割は全画面で同じ形にする */
const STEP_ICONS = {
  input: FolderOpenIcon,
  view: EyeIcon,
  edit: SlidersHorizontalIcon,
  output: FileOutputIcon,
  quality: ChartNoAxesColumnIncreasingIcon,
  fps: FilmIcon,
  size: ScalingIcon,
  encoding: LanguagesIcon,
  newline: WrapTextIcon,
  bom: BinaryIcon,
  estimate: GaugeIcon,
  export: FilePlus2Icon,
  split: ScissorsIcon,
  extract: PackageOpenIcon,
}

/** 手順の開閉。畳んでいるあいだは、今の値を summary として見出しの横に出す */
export interface StepFold {
  open: boolean
  onOpenChange: (open: boolean) => void
  summary: ReactNode
}

/** サイドバーに上から並べる手順のひとまとまり。fold を渡すと 1 行に畳める */
export function Step({
  icon,
  title,
  fold,
  notice,
  children,
}: {
  icon: keyof typeof STEP_ICONS
  title: string
  fold?: StepFold
  /** 畳んでも隠さない注意書き */
  notice?: ReactNode
  children: ReactNode
}) {
  const Icon = STEP_ICONS[icon]
  const heading = (
    <>
      <Icon className="size-4 shrink-0" aria-hidden />
      <span className="shrink-0">{title}</span>
    </>
  )
  return (
    <Collapsible asChild open={fold?.open ?? true} onOpenChange={fold?.onOpenChange}>
      <section className="mb-px">
        <h2 className="bg-step text-[13px] font-semibold">
          {fold ? (
            <CollapsibleTrigger className="flex w-full items-center gap-2 px-4 py-1.5 text-left">
              {heading}
              <span className="min-w-0 flex-1 truncate text-xs font-normal">
                {!fold.open && fold.summary}
              </span>
              <Caret open={fold.open} />
            </CollapsibleTrigger>
          ) : (
            <span className="flex items-center gap-2 px-4 py-1.5">{heading}</span>
          )}
        </h2>
        <div className="flex flex-col gap-2.5 px-4 has-[>:not([hidden])]:pt-2.5 has-[>:not([hidden])]:pb-3">
          {notice}
          <CollapsibleContent className="flex flex-col gap-2.5">{children}</CollapsibleContent>
        </div>
      </section>
    </Collapsible>
  )
}

/** 手順の下に添える補足 */
export function StepHint({ children }: { children: ReactNode }) {
  return <p className="text-[11px] leading-normal text-muted-foreground">{children}</p>
}
