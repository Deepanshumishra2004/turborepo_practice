interface PropTypes {
    Placeholder : string
}
export function Input({Placeholder}:PropTypes){


    return <div>

        <input type="text" placeholder={Placeholder}/>
    </div>
}