import type { ReactNode } from 'react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Caret } from './Caret'

/** 手順の開閉。畳んでいるあいだは、今の値を summary として見出しの横に出す */
export interface StepFold {
  open: boolean
  onOpenChange: (open: boolean) => void
  summary: ReactNode
}

/** サイドバーに上から並べる手順のひとまとまり。fold を渡すと 1 行に畳める */
export function Step({
  index,
  title,
  fold,
  notice,
  children,
}: {
  index: number
  title: string
  fold?: StepFold
  /** 畳んでも隠さない注意書き */
  notice?: ReactNode
  children: ReactNode
}) {
  const heading = (
    <>
      <span className="shrink-0 text-[11px] tabular-nums">{index}</span>
      <span className="shrink-0">{title}</span>
    </>
  )
  return (
    <Collapsible asChild open={fold?.open ?? true} onOpenChange={fold?.onOpenChange}>
      <section className="flex flex-col gap-2.5 border-b border-secondary px-4 py-3.5">
        <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {fold ? (
            <CollapsibleTrigger className="-my-1.5 flex w-full items-center gap-2 py-1.5 text-left uppercase hover:text-foreground">
              {heading}
              <span className="min-w-0 flex-1 truncate font-normal tracking-normal text-foreground normal-case">
                {!fold.open && fold.summary}
              </span>
              <Caret open={fold.open} />
            </CollapsibleTrigger>
          ) : (
            <span className="flex items-center gap-2">{heading}</span>
          )}
        </h2>
        {notice}
        <CollapsibleContent className="flex flex-col gap-2.5">{children}</CollapsibleContent>
      </section>
    </Collapsible>
  )
}

/** 手順の下に添える補足 */
export function StepHint({ children }: { children: ReactNode }) {
  return <p className="text-[11px] leading-normal text-muted-foreground">{children}</p>
}
