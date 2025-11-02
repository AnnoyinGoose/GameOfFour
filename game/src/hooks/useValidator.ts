import { setGamePath } from "../store/game/slice";
import { changePage } from "../store/navigation/slice";
import { useAppDispatch } from "./hooks";

export const useValidator = () => {

    type IPlayer = 'player_1' | 'player_2';
    type ICoordinate = [number, number];
    type IBoardState = 'waiting' | 'pending' | 'win' | 'draw';

    interface IWinnerInfo {
        who: IPlayer;
        positions: ICoordinate[];
    }

    interface IStepInfo {
        player_1: ICoordinate[];
        player_2: ICoordinate[];
        board_state: IBoardState;
        winner?: IWinnerInfo;
    }
    //шаблон по литералам для динамического добавления полей
    interface IGameResult {
        [key: `step_${number}`]: IStepInfo;
    }

    const dispatch = useAppDispatch();

    function validator(moves: number[]): IGameResult {
        const result: IGameResult = {};
        const rows = 6;
        const cols = 7;

        let board: number[][] = Array(rows).fill(0).map(() => Array(cols).fill(0));
        let player1Coords: ICoordinate[] = [];
        let player2Coords: ICoordinate[] = [];
        let gameState: IBoardState = 'waiting';
        let winner: IWinnerInfo | undefined = undefined;

        result.step_0 = {
            player_1: [],
            player_2: [],
            board_state: moves.length === 0 ? 'waiting' : 'pending'
        };

        if (moves.length > 0) {
            gameState = 'pending';
            result.step_0.board_state = 'pending';
        }

        for (let step = 1; step <= moves.length; step++) {
            if (gameState === 'win' || gameState === 'draw') {
                break;
            }

            const move = moves[step - 1];
            const currentPlayer: IPlayer = step % 2 === 1 ? 'player_1' : 'player_2';
            const playerValue = step % 2 === 1 ? 1 : 2;

            if (move < 0 || move >= cols) {
                result[`step_${step}`] = {
                    ...result[`step_${step - 1}`]
                };
                continue;
            }

            let row = -1;
            for (let r = rows - 1; r >= 0; r--) {
                if (board[r][move] === 0) {
                    row = r;
                    board[r][move] = playerValue;
                    break;
                }
            }

            if (row === -1) {
                result[`step_${step}`] = {
                    ...result[`step_${step - 1}`]
                };
                continue;
            }

            const newCoord: ICoordinate = [row, move];
            if (currentPlayer === 'player_1') {
                player1Coords = [...player1Coords, newCoord];
            } else {
                player2Coords = [...player2Coords, newCoord];
            }

            // проверка на условие победы
            const winPositions = checkWin(board, row, move, playerValue);
            if (winPositions.length === 4) {
                gameState = 'win';
                winner = {
                    who: currentPlayer,
                    positions: winPositions
                };
            }
            // проверка на условие ничъи
            else if (isBoardFull(board)) {
                gameState = 'draw';
            }

            result[`step_${step}`] = {
                player_1: [...player1Coords],
                player_2: [...player2Coords],
                board_state: gameState,
                ...(winner && { winner })
            };
        }

        return result;
    }

    function checkWin(board: number[][], row: number, col: number, player: number): ICoordinate[] {
        const directions = [[0, 1],[1, 0], [1, 1], [1, -1]];

        for (const [dr, dc] of directions) {
            let count = 1;
            const positions: ICoordinate[] = [[row, col]];

            for (let i = 1; i < 4; i++) {
                const newRow = row + dr * i;
                const newCol = col + dc * i;
                if (isValidPosition(board, newRow, newCol) && board[newRow][newCol] === player) {
                    count++;
                    positions.push([newRow, newCol]);
                } else {
                    break;
                }
            }

            for (let i = 1; i < 4; i++) {
                const newRow = row - dr * i;
                const newCol = col - dc * i;
                if (isValidPosition(board, newRow, newCol) && board[newRow][newCol] === player) {
                    count++;
                    positions.push([newRow, newCol]);
                } else {
                    break;
                }
            }

            if (count >= 4) {
                return positions.slice(0, 4);
            }
        }

        return [];
    }

    function isValidPosition(board: number[][], row: number, col: number): boolean {
        return row >= 0 && row < board.length && col >= 0 && col < board[0].length;
    }

    function isBoardFull(board: number[][]): boolean {
        return board[0].every(cell => cell !== 0);
    }
    const makeAnArray = (event: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(setGamePath(event.target.value.split(',').map(Number).filter(num => !isNaN(num))));
    }
    const resetValidator = () => {
        dispatch(setGamePath([]));
    }
    const handleGoBack = () => {
        dispatch(changePage("menu"))
    }
    return {
        validator,
        makeAnArray,
        resetValidator,
        handleGoBack
    }
}
