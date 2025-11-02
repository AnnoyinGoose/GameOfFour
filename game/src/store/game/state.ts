

export interface IGameState {
    matrix:number[][],
    gamePath:number[],
    isPlayer1:boolean,
    modalActive:boolean,
    message:string,
    modalSettings:boolean,
    fieldSize:number,
    winCondition:number,
    // validator:IValidator
}
export const initialState: IGameState = {
    matrix:[
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    // [0,0,0,0,0,0,0],
  ],
    isPlayer1:true,
    modalActive: false,
    message:"",
    gamePath:[],
    modalSettings:false,
    winCondition:4,
    fieldSize:7,
};