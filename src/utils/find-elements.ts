import SELECTOR from "~constants/selectors"

export const findAddNewBtn = () => {
  const buttons = Array.from(
    document.querySelectorAll<HTMLElement>(SELECTOR.ADD_NEW_BTN)
  )

  const addButton = buttons.find((el) =>
    el.textContent?.trim().toLowerCase().includes("add new")
  )

  return addButton
}

export const findKeyInput = ({ index }: { index: number }) => {
  const input = document.querySelector<HTMLInputElement>(
    `input[name="environmentVariables[${index}].name"]`
  )

  return input
}

export const findValueInput = ({ index }: { index: number }) => {
  const input = document.querySelector<HTMLInputElement>(
    `input[name="environmentVariables[${index}].value"]`
  )

  return input
}
