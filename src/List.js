
import ListItem from "./Listitem";


function List()
{
    const listact =["Wake up at 5:30 AM", "Coffee", "Walking", "Cold-shower", "Prayer", "Work/Learn"]

    return (
        <>
        <div className="list-container">
            <h1>My Priors of the DAY!!</h1>
        {
            listact.map(function(item){
                return <ListItem activity ={item} /> 
            })
        }
        </div>
            
        
        </>
    )
}

export default List