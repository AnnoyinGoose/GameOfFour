import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "./state";

const gameSlice = createSlice({
    name: 'game',
    initialState: initialState,
    reducers: {
        changeMatrix: (state, action) => {
            let object: string = action.payload.coord;
            let row = object[0];
            let column = object[1];
            state.matrix[+row][+column] = action.payload.value;
            state.isPlayer1 = !state.isPlayer1;
        },
        clearModal: (state) => {
            state.message = '';
            state.modalActive = false;
            state.modalSettings = false;
        },
        setMessageAndActiveModal: (state, action) => {
            state.modalActive = true;
            state.message = action.payload;
        },
        setGamePath: (state, action) => {
            state.gamePath = action.payload;
        },
        setModalSettingsOn: (state) => {
            state.modalSettings = true;
        },
        setFieldSize: (state, action) => {
            if (action.payload == "+" && state.fieldSize < 10) {
                if (state.fieldSize < 11) {
                    state.fieldSize++
                    const rows = state.fieldSize - 1;
                    const columns = state.fieldSize;
                    state.matrix = Array(rows).fill(0).map(() =>
                        Array(columns).fill(0)
                    );
                }
            }
            if (action.payload == "-") {
                if (state.fieldSize > 4) {
                    state.fieldSize--
                    const rows = state.fieldSize - 1;
                    const columns = state.fieldSize;
                    state.matrix = Array(rows).fill(0).map(() =>
                        Array(columns).fill(0)
                    )
                }


            }
        },
        setWinCondition: (state, action) => {
            if (action.payload == "+") {
                if (state.winCondition < 10) {
                    state.winCondition++
                }
            }
            if (action.payload == "-") {
                if (state.winCondition > 2) {
                    state.winCondition--
                }
            }
        },

        resetGameState: (state) => {
            const rows = state.fieldSize - 1;
            const columns = state.fieldSize;
            state.matrix = Array(rows).fill(0).map(() =>
                Array(columns).fill(0)
            )
            state.isPlayer1 = true;
            state.modalActive = false;
            state.message = "";
            state.gamePath = [];
            state.modalSettings = false;
        }

    }
})
export const {
    changeMatrix,
    resetGameState,
    setMessageAndActiveModal,
    clearModal,
    setGamePath,
    setModalSettingsOn,
    setFieldSize,
    setWinCondition
} = gameSlice.actions;
export default gameSlice.reducer;