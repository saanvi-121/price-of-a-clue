// A stable callback ref moves focus once when the new screen or clue appears.
export function focusOnMount(element: HTMLElement | null) {
  element?.focus()
}
