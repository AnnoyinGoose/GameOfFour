import { useAppDispatch, useAppSelector } from "../../hooks/hooks"
import { setFieldSize, setWinCondition } from "../../store/game/slice"
import { MenuBtn } from "../MenuBtn/MenuBtn"
import { SquareBtn } from "../SquareBtn/SquareBtn"
import "./ModalSettings.css"


export const ModalSettings = ({ handleClick }: { handleClick: () => void }) => {
    const { modalSettings,fieldSize,winCondition } = useAppSelector(state => state.game)
    const dispatch=useAppDispatch();
    if (!modalSettings) return null;

    return (
        <>
            { /*modalSettings*/true && <div className="background">
                <div className="mainfield">
                    <div className="header">
                        <p className="txt">Настройки Игры</p>
                    </div>
                    <div className="settings">
                        <p className="lbl2">Размер Поля</p>
                        <div className="field">
                                <button className="btn" onClick={()=>dispatch(setFieldSize("-"))}>-</button>
                            <label className="lbl">{fieldSize}</label>
                                <button className="btn" onClick={()=>dispatch(setFieldSize("+"))}>+</button>

                        </div>
                        <p className="lbl2">Кол-во фишек подряд для победы</p>
                        <div className="winCondition">
                                <button className="btn" onClick={()=>dispatch(setWinCondition("+"))}>-</button>
                            <label className="lbl">{winCondition}</label>
                                <button className="btn" onClick={()=>dispatch(setWinCondition("+"))}>+</button>
                        </div>
                    </div>
                    <MenuBtn text="Закрыть" handleClick={handleClick} />
                </div>
            </div>}
        </>
    )
}