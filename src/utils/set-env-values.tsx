import type { ParsedEnvVar } from "~interfaces/env-vars-interface"

import { findAddNewBtn, findKeyInput, findValueInput } from "./find-elements"

export const setEnvValues = (vars: ParsedEnvVar[]) => {
  const addNewBtn = findAddNewBtn()

  if (!addNewBtn) return

  for (let i = 0; i < vars.length; i++) {
    setTimeout(() => {
      const keyInput = findKeyInput({ index: i })
      const valueInput = findValueInput({ index: i })

      if (!keyInput || !valueInput) addNewBtn.click()
    }, 100)

    setTimeout(() => {
      setInputValue(findKeyInput({ index: i }), vars[i].key)
      setInputValue(findValueInput({ index: i }), vars[i].value)
    }, 100)
  }
}

function setInputValue(input: HTMLInputElement, newValue: string) {
  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value"
  ).set

  nativeInputValueSetter.call(input, newValue)

  input.dispatchEvent(new Event("input", { bubbles: true }))
  input.dispatchEvent(new Event("change", { bubbles: true }))
}
