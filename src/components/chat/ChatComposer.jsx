import { useRef } from 'react'
import { useI18n } from '../../providers/I18nProvider'

function ChatComposer({ value, onChange, onSend, image, onImageChange, onRemoveImage, sending }) {
  const { t } = useI18n()
  const fileRef = useRef(null)

  return (
    <div className="rounded-[22px] border border-[var(--border-soft)] bg-white p-2 sm:p-3">
      {image ? (
        <div className="mb-3 rounded-[18px] border border-[var(--border-soft)] bg-[#f7faf7] p-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[var(--text-primary)]">{t('chat.imagePreview')}</p>
              <p className="mt-1 truncate text-xs text-[var(--text-muted)]">{image.name}</p>
            </div>
            <button type="button" className="self-start rounded-full bg-[#eff4ee] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)]" onClick={onRemoveImage}>Remove</button>
          </div>
          <img src={URL.createObjectURL(image)} alt="preview" className="mt-3 max-h-48 w-full rounded-2xl object-cover" />
        </div>
      ) : null}

      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(event) => onImageChange(event.target.files?.[0] || null)} />

      <div className="flex items-end gap-2 rounded-[18px] bg-[var(--bg-panel)] px-3 py-2 sm:px-4 sm:py-3">
        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eff4ee] text-[var(--text-primary)] transition hover:bg-[#e6efe6]"
          onClick={() => fileRef.current?.click()}
          aria-label={t('common.addImage')}
          title={t('common.addImage')}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
        </button>

        <div className="min-w-0 flex-1">
          <textarea
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={t('chat.placeholder')}
            rows={1}
            className="max-h-32 min-h-[40px] w-full resize-none border-0 bg-transparent px-1 py-2 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />
        </div>

        <button
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-accent)] text-white transition hover:bg-[#5c955f] disabled:cursor-not-allowed disabled:opacity-50"
          onClick={onSend}
          disabled={!value.trim() || sending}
          type="button"
          aria-label={sending ? t('common.sending') : t('common.send')}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2 11 13" />
            <path d="M22 2 15 22l-4-9-9-4Z" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default ChatComposer
