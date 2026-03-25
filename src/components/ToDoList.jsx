import { BlockOne } from "./BlockOne"
import { BlockTwo } from "./BlockTwo"
import { BlockThree } from "./BlockThree"
import { Provider } from "react-redux"
import { store } from "./const/store"

export const ToDoList = () => {
    return (
        <div>
            <BlockOne />

            <Provider store={store}> {/* - обязательный компонент для работы с Redux, который оборачивает те компоненты, которые будут использовать глобальное состояние (можно обернуть все приложение, тогда глобальное состояние будет доступно везде) */}
                <BlockTwo />
            </Provider>

            <BlockThree />
        </div>
    )
}