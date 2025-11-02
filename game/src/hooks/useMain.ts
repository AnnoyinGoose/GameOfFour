import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "./hooks";
import { clearModal, resetGameState, setMessageAndActiveModal } from "../store/game/slice";
import { changePage } from "../store/navigation/slice";

export const useMain = () => {
    const { matrix, isPlayer1, modalActive, winCondition } = useAppSelector(state => state.game)
    const dispatch = useAppDispatch();

    //core-функция для проверки на условие победы.
    const isNumRepeated = (matrix: number[][], n: number): boolean => {
        const rows = matrix.length;
        const cols = matrix[0].length;

        // Вспомогательная функция для проверки линии
        const checkLine = (startRow: number, startCol: number, rowStep: number, colStep: number): boolean => {
            const firstNumber = matrix[startRow][startCol];
            if (firstNumber === 0) return false; // Игнорируем нули, они не соответствуют условию победы

            for (let k = 1; k < n; k++) {
                const currentRow = startRow + rowStep * k;
                const currentCol = startCol + colStep * k;

                if (currentRow < 0 || currentRow >= rows || currentCol < 0 || currentCol >= cols) {
                    return false;
                }

                if (matrix[currentRow][currentCol] !== firstNumber) {
                    return false;
                }
            }
            return true;
        };

        // Проверка всех направлений на числа подряд
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j <= cols - n; j++) {
                if (checkLine(i, j, 0, 1)) return true; // по горизотали
            }
        }

        for (let i = 0; i <= rows - n; i++) {
            for (let j = 0; j < cols; j++) {
                if (checkLine(i, j, 1, 0)) return true; // по вертикали
            }
        }

        for (let i = 0; i <= rows - n; i++) {
            for (let j = 0; j <= cols - n; j++) {
                if (checkLine(i, j, 1, 1)) return true; //по диагонали
            }
        }

        for (let i = 0; i <= rows - n; i++) {
            for (let j = n - 1; j < cols; j++) {
                if (checkLine(i, j, 1, -1)) return true; // по диагнали в другую строрну
            }
        }

        return false;
    };

    //проверка на отсутствие нулей в матрице для соблюдения условия ничъей
    const hasZero = (matrix: number[][]) => {
        for (let i = 0; i < matrix.length; i++) {
            for (let j = 0; j < matrix[i].length; j++) {
                if (matrix[i][j] === 0) {
                    return true;
                }
            }
        }
        return false;
    };

    useEffect(() => {
        const hasWinner = isNumRepeated(matrix, winCondition);
        if (!hasWinner && !hasZero(matrix)) {
            dispatch(setMessageAndActiveModal("Ничья! Победила Дружба"));
        }
        if (hasWinner) {
            const winnerMessage = isPlayer1 ? 'Выиграл Игрок 2!' : 'Выиграл Игрок 1!';
            dispatch(setMessageAndActiveModal(winnerMessage));
        }
    }, [matrix, dispatch, isPlayer1, winCondition]);

    const handleGoBack = () => {
        dispatch(resetGameState());
        dispatch(changePage("menu"))
    }
    const handleClickModal = () => {
        dispatch(resetGameState());
        dispatch(clearModal());
    }
    const handleRefresh = () => {
        dispatch(resetGameState());
    }

    return {
        isNumRepeated,
        handleGoBack,
        handleClickModal,
        handleRefresh
    }
}