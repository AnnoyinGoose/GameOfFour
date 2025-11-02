import { SquareBtn } from "../../components/SquareBtn/SquareBtn";
import { useAppSelector } from "../../hooks/hooks"
import { useValidator } from "../../hooks/useValidator"
import "./ValidatorPage.css"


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

interface IGameResult {
    [key: `step_${number}`]: IStepInfo;
}

export const ValidatorPage = () => {
    const { isPlayer1, matrix, gamePath } = useAppSelector(state => state.game)
    const { validator, makeAnArray, resetValidator, handleGoBack } = useValidator();
    // let arr:IGameResult=JSON.parse(JSON.stringify(validator(gamePath)))
    let arr = Object.keys(validator(gamePath)) as Array<keyof IGameResult>
    console.log("AAA", arr)
    return (
        <>
            <div className="mainDiv">
                <div className="btnDivL">
                    <SquareBtn image="refresh" text="" handleClick={() => resetValidator()} />
                </div>
                <div className="diagDiv">
                    <input defaultValue={"Ведите номера колонок через зяпятую"} className="inpt" onChange={makeAnArray} type="text">
                    </input>

                    <div className="rowSteps">
                        <div className="rowColumn">
                            {Object.entries(validator(gamePath)).map(([stepKey, stepInfo], index) => (
                                <div key={stepKey} className={index % 2 == 0 ? "stepDivEven" : "stepDivNone"}>
                                    <h3>{stepKey}</h3>
                                    <div className="oneLiner">
                                        <p>Игрок 1:</p>
                                        {stepInfo.player_1.map((coord: ICoordinate[], index: number) => (
                                            <div key={index} >
                                                [{coord[0]}, {coord[1]}]
                                            </div>
                                        ))}
                                    </div>

                                    <div className="oneLiner">
                                        <p>Игрок 2:</p>
                                        {stepInfo.player_2.map((coord: ICoordinate[], index: number) => (
                                            <div key={index}>
                                                [{coord[0]}, {coord[1]}]
                                            </div>
                                        ))}
                                    </div>

                                    <div className="oneLiner">
                                        <p>Состояние доски:</p> {stepInfo.board_state}
                                    </div>

                                    {stepInfo.winner && (
                                        <div className="oneLiner">
                                            <p>Победитель:</p> {stepInfo.winner.who}
                                            <div className="oneLiner">
                                                <p>Позиции:</p>
                                                {stepInfo.winner.positions.map((pos: ICoordinate, index: number) => (
                                                    <div key={index}>
                                                        [{pos[0]}, {pos[1]}]
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                        <div className="rowColumn">
                            {Object.entries(validator(gamePath)).map(([stepKey, stepInfo], index) => (
                                <div key={stepKey} className={index % 2 == 1 ? "stepDiv" : "stepDivNone"}>
                                    <h3>{stepKey}</h3>
                                    <div className="oneLiner">
                                        <p>Игрок 1:</p>
                                        {stepInfo.player_1.map((coord: ICoordinate[], index: number) => (
                                            <div key={index}>
                                                [{coord[0]}, {coord[1]}]
                                            </div>
                                        ))}
                                    </div>

                                    <div className="oneLiner">
                                        <p>Игрок 2:</p>
                                        {stepInfo.player_2.map((coord: ICoordinate[], index: number) => (
                                            <div key={index} >
                                                [{coord[0]}, {coord[1]}]
                                            </div>
                                        ))}
                                    </div>

                                    <div className="oneLiner">
                                        <p>Состояние доски:</p> {stepInfo.board_state}
                                    </div>

                                    {stepInfo.winner && (
                                        <div className="oneLiner">
                                            <p>Победитель:</p> {stepInfo.winner.who}
                                            <div className="oneLiner">
                                                <p>Позиции:</p>
                                                {stepInfo.winner.positions.map((pos: ICoordinate, index: number) => (
                                                    <div key={index}>
                                                        [{pos[0]}, {pos[1]}]
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="btnDivR">
                    <SquareBtn image="arrow-right" text="" handleClick={() => handleGoBack()} />
                </div>
            </div>
        </>
    )
}