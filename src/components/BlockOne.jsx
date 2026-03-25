import { useState } from "react"

export const BlockOne = () => {
    const [value, setValue] = useState('')
    const [text, setText] = useState('')

    function handleChange(event) {
        setValue(event.target.value)
    }

    function addTextContent() {
        setText(value)
        setValue('')
    }

    return (
        <div className="block">
            <h2>Use state</h2>
            <div className="content">
                <span>{text}</span>
                <input type="text" placeholder="Введите текст" value={value} onChange={handleChange} />
                <button onClick={addTextContent}>Добавить</button>
            </div>
        </div>
    )
}