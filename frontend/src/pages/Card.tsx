import NavBar from "../components/NavBar";
import { useParams } from "react-router-dom";
import { useGetTitleById } from "../hooks/title";

const CardDetails = () => {
    const { titleId } = useParams<{ titleId: string }>();
    const { data: cardTitle, isLoading, isError } = useGetTitleById(titleId ?? '');

    return (
        <div>
            <NavBar />
            {isLoading ? (
                <p className="text-white">Loading Board...</p>
            ) : isError ? (
                <p className="text-red-500">Failed to load board. Please try again.</p>
            ) : cardTitle ? (
                <div className="p-5">
                    <h1 className="text-white text-2xl font-bold">{cardTitle.title}</h1>
                    <p className="text-white mt-2">{cardTitle.description}</p>
                </div>
            ) : null}

            <div className="grid grid-cols-3 mt-15">
                <div className="card w-96 bg-base-100 shadow-sm">
                    <div className="card-body">
                        <div className="flex justify-between">
                            <h2 className="text-xl font-bold">TO DO</h2>
                        </div>

                        <div className="mt-6">
                            <button className="btn btn-primary btn-block">Add a Card</button>
                        </div>
                    </div>
                </div>

                <div className="card w-96 bg-base-100 shadow-sm">
                    <div className="card-body">
                        <div className="flex justify-between">
                            <h2 className="text-xl font-bold">IN PROGRESS</h2>
                        </div>

                        <div className="mt-6">
                            <button className="btn btn-primary btn-block">Add a Card</button>
                        </div>
                    </div>
                </div>

                <div className="card w-96 bg-base-100 shadow-sm">
                    <div className="card-body">
                        <div className="flex justify-between">
                            <h2 className="text-xl font-bold">TASKS COMPLETED</h2>
                        </div>

                        <div className="mt-6">
                            <button className="btn btn-primary btn-block">Add a Card</button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CardDetails;