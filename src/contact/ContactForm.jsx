import { useState } from 'react'
import Swal from 'sweetalert2'
import emailjs from '@emailjs/browser'
import { useTranslation } from 'react-i18next'

import { getEnvVariables } from './helpers'
import { useForm } from './hooks/useForm'

const { VITE_PUBLIC_KEY, VITE_SERVICE_ID, VITE_TEMPLATE_ID } = getEnvVariables()

const formData = { name: '', email: '', phone: '', message: '' }

const campo = 'w-full rounded-lg border-slate-300 bg-white text-sm focus:border-brand-500 focus:ring-brand-500 dark:border-white/10 dark:bg-ink-900 dark:text-slate-100'

export const ContactForm = () => {
  const { t } = useTranslation()
  const [enviado, setEnviado] = useState(false)
  const validaciones = {
    name: [(v) => /^[a-záéíóúüñ\s]+$/i.test(v), t('contacto.validaciones.nombre')],
    email: [(v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v), t('contacto.validaciones.correo')],
    phone: [(v) => /^\+?[\d\s-]{10,15}$/.test(v), t('contacto.validaciones.telefono')],
    message: [(v) => v.trim().length > 0, t('contacto.validaciones.mensaje')]
  }
  const { name, email, phone, message, onInputChange, nameValid, emailValid, phoneValid, messageValid, onResetForm, isFormValid } = useForm(formData, validaciones)

  const alEnviar = (e) => {
    e.preventDefault()
    setEnviado(true)
    if (!isFormValid) return
    emailjs.send(`${VITE_SERVICE_ID}`, `${VITE_TEMPLATE_ID}`, { name, email, message, phone }, `${VITE_PUBLIC_KEY}`)
      .then(() => {
        Swal.fire({ icon: 'success', text: t('contacto.ok'), confirmButtonColor: '#4B6587' })
        setEnviado(false)
        onResetForm()
      })
      .catch(() => Swal.fire({ icon: 'error', text: t('contacto.error'), confirmButtonColor: '#4B6587' }))
  }

  const error = (msg) => enviado && msg && <span className="mt-1 block text-xs text-red-500">{msg}</span>

  return (
    <form onSubmit={alEnviar} noValidate className="panel grid gap-4 p-6 sm:grid-cols-2">
      <label className="text-sm">
        {t('contacto.nombre')}
        <input type="text" name="name" value={name} onChange={onInputChange} autoComplete="name" className={`${campo} mt-1`} />
        {error(nameValid)}
      </label>
      <label className="text-sm">
        {t('contacto.correo')}
        <input type="email" name="email" value={email} onChange={onInputChange} autoComplete="email" className={`${campo} mt-1`} />
        {error(emailValid)}
      </label>
      <label className="text-sm sm:col-span-2">
        {t('contacto.telefono')}
        <input type="tel" name="phone" value={phone} onChange={onInputChange} autoComplete="tel" className={`${campo} mt-1`} />
        {error(phoneValid)}
      </label>
      <label className="text-sm sm:col-span-2">
        {t('contacto.mensaje')}
        <textarea name="message" rows={4} value={message} onChange={onInputChange} className={`${campo} mt-1`} />
        {error(messageValid)}
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="boton-primario">{t('contacto.enviar')}</button>
      </div>
    </form>
  )
}
