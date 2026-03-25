import { useDispatch, useSelector } from "react-redux"
import { changeColor } from "./const/BlockTwoSlice"

export const BlockTwo = () => {
    const color = useSelector(state => state.ColorSlice.color) // - получаем цвет из глобального состояния (грубо говоря переменная)
    const dispatch = useDispatch() // - позволяет выполнять действия (вызывать функции) для изменения глобального состояния

    return (
        <div className="block">
            <h2>Redux Toolkit</h2>
            <div
                style={{
                    backgroundColor: color,
                    width: '100px',
                    height: '100px',
                    border: '1px solid black',
                    borderRadius: '20%',
                    transition: 'background-color 1s',
                }}
            ></div>
            <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }} className="btns">
                <button onClick={() => dispatch(changeColor('red'))}>Красный</button>
                <button onClick={() => dispatch(changeColor('blue'))}>Синий</button>
            </div>
        </div>
    )
}