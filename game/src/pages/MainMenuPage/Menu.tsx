import "./Menu.css"
import { MenuBtn } from "../../components/MenuBtn/MenuBtn"
import { useAppDispatch, useAppSelector } from "../../hooks/hooks"
import { GamePage } from "../GamePage/GamePage";
import { changePage } from "../../store/navigation/slice";
import { ValidatorPage } from "../ValidatorPage/ValidatorPage";
import { ModalSettings } from "../../components/ModalSettings/ModalSettings";
import { clearModal, setModalSettingsOn } from "../../store/game/slice";

export const Menu = () => {

    const dispatch = useAppDispatch();
    const { game, settings, menu, validator } = useAppSelector(state => state.navigation.currentPage)
    const { modalSettings } = useAppSelector(state => state.game)

    const setGame = () => {
        dispatch(changePage("game"))
    }
    const setValidator = () => {
        dispatch(changePage("validator"))
    }
    const openSettings = () => {
        dispatch(setModalSettingsOn());
        console.log(modalSettings)
    }
    const closeSettings = () => {
        dispatch(clearModal());
    }

    return (
        <div className="mainBlock">
            {menu && <div className="menuBlock">
                <MenuBtn handleClick={() => setGame()} text="Играть" />
                <MenuBtn handleClick={() => setValidator()} text="validator()" />
                <MenuBtn handleClick={() => openSettings()} text="Настройки" />
            </div>}
            {game && <GamePage />
            }
            {validator && <ValidatorPage />}
            <ModalSettings handleClick={closeSettings} />
        </div>
    )

}