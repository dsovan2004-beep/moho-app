// Filter pills: one sideways-sliding row on phones, wrapping from sm up, so results stay near the top.
export const CHIP_ROW = 'flex gap-2 -mx-4 overflow-x-auto px-4 py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:shrink-0 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0'
// The chosen pill leads the row on phones, so it is never slid out of sight.
export const CHOSEN_CHIP = 'order-first sm:order-none'
