import React, { useState } from 'react'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

const PhoneInputComponent = ({ onValidPhone }: { onValidPhone?: (phone: string) => void }) => {
  const [value, setValue] = useState('')
  const [isValid, setIsValid] = useState(true)

  const handleChange = (
    phone: string,
    data: any,
    event: React.ChangeEvent<HTMLInputElement>,
    formattedValue: string
  ) => {
    setValue(phone)
    const isValidNow = phone.length >= 10 && /^\d+$/.test(phone)
    setIsValid(isValidNow)

    if (isValidNow && onValidPhone) {
      onValidPhone(phone)
    }
  }

  return (
    <div className="w-full">
      <PhoneInput
        country={'br'}
        value={value}
        onChange={handleChange}
        inputProps={{
          name: 'phone',
          required: true,
          'aria-invalid': !isValid,
          'aria-describedby': 'phone-error',
        }}
        containerClass="w-full"
        inputClass={`w-full px-4 py-2 border text-black rounded-md outline-none transition duration-200 ${
          isValid ? 'border-gray-300 focus:border-blue-500' : 'border-red-500'
        }`}
        buttonClass="!border-r !border-gray-300 bg-white"
      />
      {!isValid && (
        <small id="phone-error" className="text-red-500 mt-1 block text-sm">
          Número inválido
        </small>
      )}
    </div>
  )
}

export default PhoneInputComponent
