import useHttp from "../hooks/useHTTP.js";
import Error from "./Error.jsx";
import MealItem from "./MealItem.jsx";

const requestConfig = {}

export default function Meals(){
    
    const { 
        data: mealsData,
        isLoading, 
        error 
    } = useHttp("http://localhost:3000/meals", requestConfig, []);

    console.log("Meals data", mealsData);

    if(isLoading){
        return <p className="center">Fetching meals ...</p>
    }

    if(error) {
        return (
           <Error
                title="An error occured, failed to fetch meals."
                message={error}
            />
        )    
    }

    return (
        <ul id="meals">
            {mealsData.map((meal)=> {
                return (
                    <MealItem key={meal.id} meal={meal}/>
                );
            })}
        </ul>
    );
}