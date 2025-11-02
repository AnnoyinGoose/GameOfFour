import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "./state";

const navSlice = createSlice({
    name: 'navigation',
    initialState: initialState,
    reducers: {
        changePage: (state, action) => {
            if (action.payload == "menu") {
                state.currentPage.menu = true;
                state.currentPage.game = false;
                state.currentPage.settings = false;
                state.currentPage.validator = false;
            }
            if (action.payload == "game") {
                state.currentPage.menu = false;
                state.currentPage.game = true;
                state.currentPage.settings = false;
                state.currentPage.validator = false;

            }
            if (action.payload == "settings") {
                state.currentPage.menu = false;
                state.currentPage.game = false;
                state.currentPage.settings = true;
                state.currentPage.validator = false;

            }
            if (action.payload == "validator") {
                state.currentPage.menu = false;
                state.currentPage.game = false;
                state.currentPage.settings = false;
                state.currentPage.validator = true;

            }
        },
        resetNavigation: () => initialState,

    }
})
export const { resetNavigation, changePage } = navSlice.actions;
export default navSlice.reducer;