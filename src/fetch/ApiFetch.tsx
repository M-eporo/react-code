import React, { createContext, useEffect, useState } from 'react'

type ResourceType = "posts" | "comments" | "albums" | "photos" | "todos" | "users";
type ResourceContext =
const ResourceContext = createContext(undefined);

function useResourceContext() {
    const  context = useContext(ResourceContext);
    if(!context) {
        throw new Error("Context Error");
    }   
    return context;
}
function useFetch() {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        const abortController = new AbortController();
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/posts", {
                        signal: abortController.signal
                    }
                );
                if(!response.ok) {
                    throw new Error("Error");
                }
                const result = await response.json();
                if(isMounted) {
                    setData(result);
                }
            } catch(e) {
                if(abortController.signal.aborted) {
                    console.log("Fetch Aborted");
                } else {
                    if(isMounted) {
                        setError(error);
                    }
                }
            } finally {
                setLoading(false);
            }
        }
        fetchData();
        return () => {
            isMounted = false;
            abortController.abort();
        }
    }, [])
    return { loading, data, error };
}

const InputForm = () => {
    const [resource, setResource] = useState("");
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        if(e.target.value !== "") {
            setResource(e.target.value);
        }

    };
    return (
        <div>
            <form>
                <div>
                    <label htmlFor="resouces">Resources</label>
                    <select
                        name="resouces"
                        id="resouces"
                        value={resource}
                        onChange={handleChange}
                    >
                        <option value="posts">Posts</option>
                        <option value="comments">Comments</option>
                        <option value="albums">Albums</option>
                        <option value="photos">Photos</option>
                        <option value="todos">Todos</option>
                        <option value="users">Users</option>
                    </select>
                </div>
                <button>Submit</button>
                <p>{resource}</p>
            </form>
        </div>
    );
};

const ApiFetch = () => {

    return (
        <>
            <div>fetch</div>
            <InputForm/>
        </>
    );
}

export default ApiFetch
