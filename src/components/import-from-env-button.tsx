import React, { useRef, useState } from "react"

import UploadIcon from "~components/upload-icon"
import { parseDotenv } from "~utils/parse-dot-env"
import { setEnvValues } from "~utils/set-env-values"

const ENV_FILE_REGEX = /^\.env(\..+)?$/

export const ImportFromEnvButton: React.FC = () => {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [isReading, setIsReading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleClick = () => {
    setErrorMessage(null)
    inputRef.current?.click()
  }

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    const file = fileList[0]

    const isEnvFile = ENV_FILE_REGEX.test(file.name)

    if (!isEnvFile) {
      setErrorMessage(
        "Please select a valid .env file. Show hidden files if needed (⌘+Shift+.)"
      )
      return
    }

    setIsReading(true)
    try {
      const text = await file.text()
      const vars = parseDotenv(text)
      await setEnvValues(vars)
      document.dispatchEvent(
        new CustomEvent("env-jet:env-vars", { detail: { vars } })
      )
    } catch (err) {
      setErrorMessage("Failed to read selected file.")
    } finally {
      setIsReading(false)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      {errorMessage ? (
        <span className="text-xs text-red-600">{errorMessage}</span>
      ) : null}

      <input
        ref={inputRef}
        type="file"
        accept=".env"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
        hidden
      />
      <button
        type="button"
        onClick={handleClick}
        disabled={isReading}
        className="flex items-center justify-center gap-2 rounded-md px-3 py-2.5 shadow-sm bg-primary text-white hover:bg-orange-600 disabled:opacity-60 w-full font-bold text-[14px] duration-200 transition-all"
        title="Import from .env files">
        <UploadIcon className="size-5" />
        {isReading ? "Reading…" : "Import from .env"}
      </button>
    </div>
  )
}

export default ImportFromEnvButton
