import { useAppSelector } from "../../hooks/hooks"
import { MenuBtn } from "../MenuBtn/MenuBtn"
import "./ModalInfo.css"

//Модально окно для отображения победителя или других информационных сообщений

export const ModalInfo = ({ handleClick }: { handleClick: () => void }) => {
    const { modalActive, message } = useAppSelector(state => state.game)

    if (!modalActive) return null;

    return (
        <div className="background">
            <div className="mainfield">
                <div className="header">
                    <p className="txt">Сообщение</p>
                </div>
                <p className="msg">{message}</p>
                <MenuBtn text="OK" handleClick={handleClick} />
            </div>
        </div>
    )
}