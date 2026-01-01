import { useState } from "react"

function ListItem(props)
{
    
    const [checked, setchecked] = useState(false)

        const handlechange=()=> {
            setchecked(!checked)
        }

    return(
        <div className="list-item">
            <input onChange={handlechange} type="checkbox"></input>
            <span style={{textDecoration:checked?"line-through":"none"}}>{props.activity}</span>
        </div>
    )
        
}

export default ListItem