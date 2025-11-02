import './MenuBtn.css';
interface IMenu{
    text:string,
    disabled?:boolean,
    handleClick:()=>void,
}
export const MenuBtn=(props:IMenu)=>{
    return(
        <button onClick={props.handleClick} className="menubtn">
            {props.text}
        </button>
    )
}