interface IPage {
  settings: boolean,
  menu: boolean,
  game: boolean,
  validator: boolean,
}
export interface IGameState {
  currentPage: IPage
}
export const initialState: IGameState = {
  currentPage: {
    settings: false,
    menu: true,
    game: false,
    validator: false,
  }
};