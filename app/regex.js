"use client"

import { useState } from 'react'

export default function Regex() {
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')

    const handlePasswordChange = e => setPassword(e.target.value)
    const handleConfirmPasswordChange = e => setConfirmPassword(e.target.value)

    const handleEnterToValidate = e => { if (e.key === 'Enter') validatePassword() }
    const validatePassword = () => {
        const pswdRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[@#&*!])[a-z\d@#&*!]{4,8}$/

        if (!pswdRegex.test(password)) {
            setMessage("Passord must be at least 4-8 characters long and include at least one number, one lowercase letter and one special character (@ # & * !)")
        }
        else if (password !== confirmPassword) {
            setMessage("Passwords do not match")
        }
        else {
            setMessage("Password is valid and confirmed")
            setPassword("")
            setConfirmPassword("")
        }
        setTimeout(() => setMessage(""), 5000)
        return
    }
    return (
        <div className='main'>
            <h1>Regex</h1>

            {message && <p className='message'>{message}</p>}

            <div className='input-field'>
                <label htmlFor="password">Password:</label>
                <input type="text" id='password' onChange={handlePasswordChange} value={password} />

                <label htmlFor="confirmPassword">Confirm password:</label>
                <input type="text" id='confirmPassword' onChange={handleConfirmPasswordChange} value={confirmPassword} onKeyDown={handleEnterToValidate} />
            </div>

            <button onClick={validatePassword}>Validate</button>
        </div>
    )
}