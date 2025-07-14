// components/PhoneInput.tsx
import React, { useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

const PhoneInputComponent = ({ onValidPhone }: { onValidPhone?: (phone: string) => void }) => {
  const [value, setValue] = useState('')
  const [isValid, setIsValid] = useState(true)

  const handleChange = (phone: string, data: any, event: any, formattedValue: string) => {
    setValue(phone)

    // Validação básica: 10+ dígitos e formato iniciado com código de país
    const isValidNow = phone.length >= 10 && /^\d+$/.test(phone)
    setIsValid(isValidNow)

    if (isValidNow && onValidPhone) {
      onValidPhone(phone)
    }
  }

  return (
    <div>
      <PhoneInput
        country={'br'}
        value={value}
        onChange={handleChange}
        inputProps={{
          name: 'phone',
          required: true,
        }}
        inputStyle={{
          width: '100%',
          borderColor: isValid ? '#ccc' : 'red',
        }}
      />
      {!isValid && <small style={{ color: 'red' }}>Número inválido</small>}
    </div>
  )
}

export default PhoneInputComponent
