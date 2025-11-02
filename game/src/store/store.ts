import { configureStore } from "@reduxjs/toolkit"
import gameReducer from "./game/slice"; // Импортируем редюсер
import navSlice from "./navigation/slice"; // Импортируем редюсер

const store=configureStore({
    reducer:{
        game:gameReducer,
        navigation:navSlice
    },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;