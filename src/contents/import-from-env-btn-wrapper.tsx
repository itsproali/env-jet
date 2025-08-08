import cssText from "data-text:~style.css"
import type {
  PlasmoCSConfig,
  PlasmoGetInlineAnchor,
  PlasmoGetShadowHostId
} from "plasmo"

import { ImportFromEnvButton } from "~components/import-from-env-button"
import { findAddNewBtn } from "~utils/find-elements"

export const config: PlasmoCSConfig = {
  matches: ["https://*.aws.amazon.com/*"]
}

export const getShadowHostId: PlasmoGetShadowHostId = () =>
  `env-jet-import-from-env-btn`

export const getInlineAnchor: PlasmoGetInlineAnchor = async () => {
  return {
    element: findAddNewBtn(),
    insertPosition: "beforebegin"
  }
}

export const getStyle = () => {
  const style = document.createElement("style")
  style.textContent =
    cssText.replaceAll(":root", ":host(plasmo-csui)") +
    "\n:host(plasmo-csui) { width: 100%; }"
  return style
}

const ImportFromEnvBtnWrapper = () => {
  return <ImportFromEnvButton />
}

export default ImportFromEnvBtnWrapper
