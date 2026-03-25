import { useTimer } from "./const/useTimer" 

export const BlockThree = () => {
    const { timer, startTimer, stopTimer } = useTimer(); // - получаем значения из глобального состояния (timer) и функции для изменения состояния (startTimer, stopTimer)

    return (
        <div className="block">
            <h2>Zustand</h2>
            <div className="content">
                <span>{timer}</span>
                <button onClick={startTimer}>Старт</button>
                <button onClick={stopTimer}>Стоп</button>
            </div>
        </div>
    )
}