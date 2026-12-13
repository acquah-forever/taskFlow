import NavBar from "../components/NavBar";
import { useGetTitle } from "../hooks/title";
// import { useParams } from "react-router-dom";

const CardDetails = () => {
    const { data: cardTitle, isLoading } = useGetTitle()

    return (
        <div>
            <NavBar />
            {isLoading ? (<p>Loading Card</p>) : (<p>Failed to load card. Please try again</p>)}
            {cardTitle?.map((item) =>
                <div key={item._id}>
                    <h1 className="text-white">{item.title}</h1>
                </div>

            )}

        </div>
    );
};

export default CardDetails;