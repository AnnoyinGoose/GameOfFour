import "./SquareBtn.css"

interface ISBtn {
    handleClick: () => void,
    text: string,
    image?: string,
}
// Для удобства svg изображения вынесены прямо в кнопку. В случае масштабирования проекта - перенос svg-компонентов в отдельный файл и импорт по необходимости
const Arrowleft = () => (
    <svg width="50" height="50" viewBox="1 0 20 22">
        <g>
            <path d="M12,2A10,10,0,1,0,22,12,10.011,10.011,0,0,0,12,2Zm0,18a8,8,0,1,1,8-8A8.009,8.009,0,0,1,12,20Z" />
            <polygon points="13.293 7.293 8.586 12 13.293 16.707 14.707 15.293 11.414 12 14.707 8.707 13.293 7.293" />
        </g>
    </svg>
);
const Arrowright = () => (
    <svg width="50" height="50" viewBox="1 0 20 22">
        <g>
            <path d="M12,2A10,10,0,1,0,22,12,10.011,10.011,0,0,0,12,2Zm0,18a8,8,0,1,1,8-8A8.009,8.009,0,0,1,12,20Z" />
            <polygon points="9.293 8.707 12.586 12 9.293 15.293 10.707 16.707 15.414 12 10.707 7.293 9.293 8.707" />
        </g>
    </svg>

);
const Refresh = () => (
    <svg width="45" height="45" viewBox="1 0 23 19">
        <path d="M8,10.033H6.007a7.028,7.028,0,1,1,2.115,6.1,6.828,6.828,0,0,1-.762-.847L4.172,17.706a10.791,10.791,0,0,0,1.205,1.34,11.036,11.036,0,1,0-3.4-9.013H0l4.1,4.908Z" />
    </svg>

);
const Cross = () => (
    <svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><title>Trade_Icons</title><rect x="7.3" y="3.93" width="2.15" height="9.9" transform="translate(-3.82 8.52) rotate(-45)" /><rect x="3.43" y="7.8" width="9.9" height="2.15" transform="translate(-3.82 8.52) rotate(-45)" /></svg>
);
export const SquareBtn = ({ handleClick, text, image }: ISBtn) => {
    //Выбор изображения в зависимости от props
    const img = (i: string) => {
        switch (i) {
            case "arrow-left":
                return <Arrowleft />
                break;
            case "arrow-right":
                return <Arrowright />
                break;
            case "refresh":
                return <Refresh />
                break;
            case "cross":
                return <Cross />
                break;
            default:
                break;
        }
    }
    return (
        <>
            <button className="sbutton" onClick={handleClick}>
                <div>
                    {
                    image !== undefined ? img(image)
                    :
                    null
                    }
                </div>
                {
                    image == undefined ? text : null
                }
            </button>
        </>
    )
}