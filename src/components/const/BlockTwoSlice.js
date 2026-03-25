import { createSlice } from "@reduxjs/toolkit";

const ColorSlice = createSlice({
    name: 'color', // - имя слайса
    initialState: { // - начальное состояние
        color: 'white',
    },
    reducers: { // - редьюсеры
        changeColor: (state, action) => { // - функция для выполнения действия
            state.color = action.payload;
        },
    }
})

export const { changeColor, writeColor } = ColorSlice.actions;
export default ColorSlice.reducer;