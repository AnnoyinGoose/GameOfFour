import { changeMatrix, setGamePath } from "../store/game/slice";
import { useAppDispatch, useAppSelector } from "./hooks";
export interface MatrixO{
    coord:string,
    value:number,
}
//вспомогательный хук для обработки матрицы 
export const useMatrix=()=>{
    const dispatch=useAppDispatch();
    const {isPlayer1,matrix,gamePath}=useAppSelector(state=>state.game)

    const handleChangeSpot=(event: React.ChangeEvent<HTMLInputElement>)=>{
        console.log(event.target.id,
        isPlayer1?1:2,)
        let actionObject:MatrixO={
            coord:event.target.id,
            value: isPlayer1?1:2,
        };
        dispatch(changeMatrix(actionObject));
    }
    return{
        handleChangeSpot,
    }
}