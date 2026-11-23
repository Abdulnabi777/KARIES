import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import Icon from '../components/Icon'

const EMPTY_FORM = {
  full_name: '',
  gender: '',
  contact_number: '',
  email: '',
  date_of_birth: '',
  address: '',
  aadhaar_number: '',
}

const FIELD_LABELS = {
  full_name: 'Full name',
  gender: 'Gender',
  contact_number: 'Contact number',
  email: 'Email address',
  date_of_birth: 'Date of birth',
  address: 'Residential address',
  aadhaar_number: 'Aadhaar number',
}

function validateForm(form) {
  const errors = {}
  const name = form.full_name.trim()
  const email = form.email.trim()
  const mobile = form.contact_number.replace(/\D/g, '')
  const aadhaar = form.aadhaar_number.replace(/\s/g, '')

  if (!name) errors.full_name = 'Enter your full name.'
  if (!['Male', 'Female', 'Other', 'Prefer not to say'].includes(form.gender)) {
    errors.gender = 'Select one of the listed options.'
  }
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    errors.contact_number = 'Enter a valid 10-digit Indian mobile number.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!form.date_of_birth) {
    errors.date_of_birth = 'Enter your date of birth.'
  } else {
    const [y, m, d] = form.date_of_birth.split('-').map(Number)
    const birthDate = new Date(y, m - 1, d)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const isRealDate =
      birthDate.getFullYear() === y &&
      birthDate.getMonth() === m - 1 &&
      birthDate.getDate() === d

    if (!isRealDate || y < 1900 || birthDate > today) {
      errors.date_of_birth = 'Enter a valid date that is not in the future.'
    }
  }
  if (!form.address.trim()) errors.address = 'Enter your residential address.'
  if (!/^\d{12}$/.test(aadhaar)) {
    errors.aadhaar_number = 'Enter a valid 12-digit Aadhaar number.'
  }

  return errors
}

export default function Registration() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
    setNotice(null)
  }

  const submit = async (event) => {
    event.preventDefault()
    const validationErrors = validateForm(form)
    setErrors(validationErrors)
    setNotice(null)

    const firstInvalidField = Object.keys(FIELD_LABELS).find((field) => validationErrors[field])
    if (firstInvalidField) {
      document.getElementById(firstInvalidField)?.focus()
      return
    }

    const registration = {
      full_name: form.full_name.trim(),
      gender: form.gender,
      contact_number: form.contact_number.replace(/\D/g, ''),
      email: form.email.trim(),
      date_of_birth: form.date_of_birth,
      address: form.address.trim(),
      aadhaar_number: form.aadhaar_number.replace(/\s/g, ''),
    }

    setSubmitting(true)
    try {
      const { error: insertError } = await supabase
        .from('registrations')
        .insert(registration)

      if (insertError) {
        console.error('Supabase registration insert failed:', insertError)
        setNotice({
          type: 'error',
          message: `We couldn't submit your registration. ${insertError.message || 'Please try again.'}`,
        })
        return
      }

      setForm(EMPTY_FORM)
      setErrors({})

      let emailError
      try {
        const response = await supabase.functions.invoke('send-registration-email', {
          body: { record: registration },
        })
        emailError = response.error
      } catch (error) {
        console.error('Supabase registration confirmation email failed:', error)
        setNotice({
          type: 'warning',
          message: 'Your registration was saved, but we could not send the confirmation email. Please contact KARIES before submitting again.',
        })
        return
      }

      if (emailError) {
        console.error('Supabase registration confirmation email failed:', emailError)
        setNotice({
          type: 'warning',
          message: 'Your registration was saved, but we could not send the confirmation email. Please contact KARIES before submitting again.',
        })
        return
      }

      setNotice({
        type: 'success',
        message: `Your registration for KARIES is complete. A confirmation email has been sent to ${registration.email}.`,
      })
    } catch (error) {
      console.error('Unexpected registration error:', error)
      setNotice({
        type: 'error',
        message: 'Something went wrong while submitting your registration. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const fieldError = (name) => errors[name] && (
    <span className="registration-error" id={`${name}-error`}>
      {errors[name]}
    </span>
  )

  return (
    <section className="registration-section">
      <div className="container registration-container">
        <nav className="registration-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span>/</span><span aria-current="page">Registration</span>
        </nav>

        <div className="registration-heading">
          <span className="registration-kicker">Join the KARIES community</span>
          <h1>Registration</h1>
          <p>Share your details below to complete your registration.</p>
        </div>

        <div className="form-card registration-card">
          {notice && (
            <div className={`registration-notice ${notice.type}`} role={notice.type === 'success' ? 'status' : 'alert'}>
              {notice.type === 'success' && <Icon name="check" size={20} />}
              <span>{notice.message}</span>
            </div>
          )}

          <form onSubmit={submit} noValidate aria-busy={submitting}>
            <div className="registration-fields">
              <label htmlFor="full_name">
                Full name
                <input
                  id="full_name"
                  name="full_name"
                  autoComplete="name"
                  value={form.full_name}
                  onChange={updateField}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.full_name)}
                  aria-describedby={errors.full_name ? 'full_name-error' : undefined}
                  required
                />
                {fieldError('full_name')}
              </label>

              <label htmlFor="gender">
                Gender
                <select 
                id="gender" 
                name="gender" 
                value={form.gender} 
                onChange={updateField}
                aria-invalid={Boolean(errors.gender)}
                aria-describedby={errors.gender ? 'gender-error' : undefined}
                required
                >
                  <option value="" disabled>Select gender</option>
                  <option value="Male">Maledede</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
                {fieldError('gender')}
              </label>

              <label htmlFor="contact_number">
                Contact number
                <input
                  id="contact_number"
                  name="contact_number"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength="10"
                  value={form.contact_number}
                  onChange={updateField}
                  placeholder="10-digit Indian mobile number"
                  aria-invalid={Boolean(errors.contact_number)}
                  aria-describedby={errors.contact_number ? 'contact_number-error' : undefined}
                  required
                />
                {fieldError('contact_number')}
              </label>

              <label htmlFor="email">
                Email address
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  required
                />
                {fieldError('email')}
              </label>

              <label htmlFor="date_of_birth">
                Date of birth
                <input
                  id="date_of_birth"
                  name="date_of_birth"
                  type="date"
                  autoComplete="bday"
                  value={form.date_of_birth}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.date_of_birth)}
                  aria-describedby={errors.date_of_birth ? 'date_of_birth-error' : undefined}
                  required
                />
                {fieldError('date_of_birth')}
              </label>

              <label htmlFor="aadhaar_number">
                Aadhaar number
                <input
                  id="aadhaar_number"
                  name="aadhaar_number"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={form.aadhaar_number}
                  onChange={updateField}
                  placeholder="12-digit Aadhaar number"
                  aria-invalid={Boolean(errors.aadhaar_number)}
                  aria-describedby={errors.aadhaar_number ? 'aadhaar_number-error' : 'aadhaar-hint'}
                  required
                />
                {fieldError('aadhaar_number') || (
                  <span className="registration-hint" id="aadhaar-hint">Spaces are removed when your details are submitted.</span>
                )}
              </label>
            </div>

            <label htmlFor="address">
              Residential address
              <textarea
                id="address"
                name="address"
                autoComplete="street-address"
                rows="4"
                value={form.address}
                onChange={updateField}
                placeholder="Enter your full residential address"
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'address-error' : undefined}
                required
              />
              {fieldError('address')}
            </label>

            <button className="btn btn-primary registration-submit" type="submit" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="registration-spinner" aria-hidden="true" />
                  Submitting...
                </>
              ) : (
                <>
                  <Icon name="send" size={18} />
                  Complete registration
                </>
              )}
            </button>
          </form>

          <p className="registration-privacy">Your details are used to process your KARIES registration.</p>
        </div>
      </div>
    </section>
  )
}
