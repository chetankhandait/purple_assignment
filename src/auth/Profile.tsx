import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthBackdrop, TextField } from '../ui/Auth'
import { User, Warning } from '../icons'
import { DEMO, useAuth } from './store'
import { CropDialog } from './CropDialog'

type UploadError = '' | 'too-large' | 'required'
const MAX_BYTES = 5 * 1024 * 1024

/** 3f — Profile Completion (Creator): PRO-001, filled, username taken, upload errors, crop, PRO-002. */
export function ProfileCompletion() {
  const { state, setProfile } = useAuth()
  const nav = useNavigate()
  const fileRef = useRef<HTMLInputElement>(null)
  const [first, setFirst] = useState(state.profile.firstName)
  const [last, setLast] = useState(state.profile.lastName)
  const [username, setUsername] = useState(state.profile.username)
  const [avatar, setAvatar] = useState<string | null>(state.profile.avatar)
  const [uploadError, setUploadError] = useState<UploadError>('')
  const [taken, setTaken] = useState(false)
  const [cropSrc, setCropSrc] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)

  const filled = first.trim() && last.trim() && username.trim()
  const suggestions = [
    `${first}.${last}`,
    `${first}_${last.slice(0, 1)}`,
    `its${first}`,
  ].map((s) => s.toLowerCase().replace(/[^a-z0-9._]/g, ''))

  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    if (!['image/png', 'image/jpeg'].includes(f.type) || f.size > MAX_BYTES) {
      setUploadError('too-large')
      return
    }
    setUploadError('')
    const reader = new FileReader()
    reader.onload = () => setCropSrc(String(reader.result))
    reader.onerror = () => setFailed(true)
    reader.readAsDataURL(f)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!filled) return
    if (DEMO.takenUsernames.includes(username.toLowerCase())) return setTaken(true)
    if (!avatar) return setUploadError('required')
    setProfile({ firstName: first.trim(), lastName: last.trim(), username: username.toLowerCase(), avatar })
    nav('/onboarding/website')
  }

  const buttonClass = !filled
    ? 'bg-disabled text-disabled-text'
    : uploadError
      ? 'bg-[#8a8a94] text-white'
      : avatar
        ? 'bg-violet text-white hover:bg-[#4b22e8]'
        : 'bg-ink text-white hover:bg-[#2b2a32]'

  return (
    <AuthBackdrop strong top>
      <form
        onSubmit={submit}
        noValidate
        className="flex w-full max-w-[440px] flex-col items-center gap-6 rounded-2xl border border-line bg-white px-10 py-12 font-inter shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
      >
        <h1 className="text-center text-[28px] font-bold leading-[34px] text-ink-2">Complete your profile</h1>
        <p className="text-center text-[14px] leading-[17px] text-muted">This is how fans will see you.</p>

        <input ref={fileRef} type="file" accept="image/png,image/jpeg" className="hidden" onChange={pick} />
        {avatar ? (
          <div className="flex w-[90px] flex-col items-center gap-1.5">
            <button type="button" onClick={() => fileRef.current?.click()} className="size-[90px]" aria-label="Replace photo">
              <img src={avatar} alt="Profile photo" className="size-[85px] rounded-full object-cover" />
            </button>
            <button type="button" onClick={() => fileRef.current?.click()} className="text-[13px] font-medium leading-4 text-muted hover:text-ink-2">
              Replace Photo
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => fileRef.current?.click()} aria-label="Upload profile photo" className="relative size-[90px]">
            <span className={`flex size-[90px] items-center justify-center rounded-full bg-[#d9d9d9] ${uploadError ? 'ring-2 ring-[#e5484d] ring-inset' : ''}`}>
              <User size={45} className="text-[#808080]" />
            </span>
            <span className="absolute top-[68px] left-[68px] flex size-[22px] items-center justify-center rounded-full bg-ink-2 text-[14px] leading-none font-bold text-white">+</span>
          </button>
        )}
        {uploadError && (
          <p role="alert" className={`-mt-0 flex w-full items-center gap-1.5 text-[12px] leading-[15px] text-[#9c2226] ${uploadError === 'required' ? 'justify-center' : 'px-[3px]'}`}>
            <Warning size={16} className={uploadError === 'required' ? 'text-[#e5484d]' : 'text-ink-2'} />
            {uploadError === 'required' ? 'A profile photo is required' : 'This file is too large. Please use a PNG or JPG under 5MB.'}
          </p>
        )}

        <div className="flex w-full gap-3">
          <Field label="First Name" id="first">
            <TextField id="first" font="inter" placeholder="First name" autoComplete="given-name" value={first} onChange={(e) => setFirst(e.target.value)} />
          </Field>
          <Field label="Last Name" id="last">
            <TextField id="last" font="inter" placeholder="Last name" autoComplete="family-name" value={last} onChange={(e) => setLast(e.target.value)} />
          </Field>
        </div>
        <Field label="Username" id="username">
          <TextField
            id="username"
            font="inter"
            placeholder="Choose a username"
            autoComplete="username"
            value={username}
            invalid={taken}
            aria-describedby={taken ? 'username-error' : undefined}
            onChange={(e) => { setUsername(e.target.value.replace(/[^A-Za-z0-9._]/g, '')); setTaken(false) }}
          />
          {taken && (
            <>
              <p id="username-error" role="alert" className="flex items-center gap-1.5 text-[12px] leading-[15px] text-danger">
                <Warning size={14} className="text-ink-2" /> This username is already taken.
              </p>
              <div className="flex items-start gap-2">
                <span className="text-[12px] leading-[15px] text-[#73737a]">Try:</span>
                {suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => { setUsername(s); setTaken(false) }} className="rounded-full bg-[#f2f2f5] px-2.5 py-1 text-[12px] leading-[15px] text-[#17171c] hover:bg-[#e8e8ee]">
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}
        </Field>
        <p className="text-center text-[12px] leading-[15px] text-subtle">creators.app/{username.toLowerCase() || 'username'}</p>
        <button type="submit" disabled={!filled} className={`flex h-12 w-full items-center justify-center rounded-lg px-6 text-[16px] font-medium leading-6 transition-colors ${buttonClass}`}>
          Continue
        </button>
      </form>

      {cropSrc && (
        <CropDialog
          src={cropSrc}
          onCancel={() => setCropSrc(null)}
          onFail={() => { setCropSrc(null); setFailed(true) }}
          onSave={(url) => { setAvatar(url); setCropSrc(null); setUploadError('') }}
        />
      )}
      {failed && (
        <CropDialog.Failed
          onCancel={() => setFailed(false)}
          onRetry={() => { setFailed(false); fileRef.current?.click() }}
        />
      )}
    </AuthBackdrop>
  )
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium leading-4 text-muted">{label}</label>
      {children}
    </div>
  )
}
