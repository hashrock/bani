/**
 * 選択中の見た目（青の塗り）。
 * 黒い塗り（bg-primary）は保存・変換など次に押すものだけに使い、選択中には使わない
 */
export const selectedClass =
  'border-selected bg-selected text-selected-foreground hover:bg-selected hover:text-selected-foreground dark:border-selected dark:bg-selected dark:hover:bg-selected'

/** selectedClass の Toggle・ToggleGroup 版。選択中の項目だけに効く */
export const selectedOnClass =
  'data-[state=on]:border-selected data-[state=on]:bg-selected data-[state=on]:text-selected-foreground data-[state=on]:hover:bg-selected data-[state=on]:hover:text-selected-foreground'
