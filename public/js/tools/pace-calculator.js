'use strict'

// Chips under the distance and pace inputs: clicking one fills the input it belongs to.
// The chips are rendered hidden, so without JavaScript the form still works as plain inputs.

// Turns an input value into a number so chips can be compared with what was typed:
// distances accept a decimal comma, durations ("5:00", "05:00", "300") become seconds
const toComparable = (value, kind) => {
  const trimmed = value.trim()
  if (kind === 'duration') {
    if (!/^\d+(:\d{1,2}){0,2}$/.test(trimmed)) return NaN
    return trimmed.split(':').reduce((total, part) => total * 60 + Number(part), 0)
  }
  return trimmed === '' ? NaN : Number(trimmed.replace(',', '.'))
}

document.querySelectorAll('.race-chips').forEach((group) => {
  const input = document.getElementById(group.dataset.target)
  if (!input) return

  const kind = group.dataset.kind
  const chips = group.querySelectorAll('.race-chip')

  // Marks the chip whose value matches what's currently in the input
  const syncPressed = () => {
    const current = toComparable(input.value, kind)
    chips.forEach((chip) => {
      chip.setAttribute('aria-pressed', String(toComparable(chip.dataset.value, kind) === current))
    })
  }

  // Fill the input with the chip's value
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.value
      syncPressed()
    })
  })

  // Typing a matching value by hand highlights its chip too
  input.addEventListener('input', syncPressed)

  group.hidden = false
  syncPressed()
})
