import { use, useState } from "react";

const cache = new Map();
type PostType = {
    usertId: number;
    id: number;
    title: string;
    body: string;
};
type UserType = {
    id: number;
    name: string;
    email: string;
    phone: string;
};
type CommentType = {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
};
type AlbumType = {
    id: number;
    userId: number
    title: string;
};
type PhotoType = {
    albumId: number;
    id: number;
    title: string;
    url: string;
};
type TodoType = {
    userId: number
    id: number;
    title: string;
    completed: boolean;
};
type RequestType = "posts" | "users" | "comments" | "albums" | "photos" | "todos";
type RequestMapType = {
    "posts": PostType[];
    "users": UserType[];
    "comments": CommentType[];
    "albums": AlbumType[];
    "photos": PhotoType[];
    "todos": TodoType[];
};

function cacheFetchData(url: RequestType) {
    if(!cache.has(url)) {
        cache.set(url, fetchData(url));
    }
    return cache.get(url);
}
async function fetchData<K extends keyof RequestMapType>(url: K): Promise<RequestMapType[K] | undefined> {
    try {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/${url}`
        );
        if(!response.ok) {
            throw new Error("Error");
        }
        return await response.json();
    } catch(e: unknown) {
        if(e instanceof Error) {
            console.log(e.message);
        } else {
            console.log("Unknown Error");
        }
    }
}

export default function Use01() {
    const [requestType, setRequestType] = useState<RequestType | "">("");
    const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        if(e.target.value === "") {
            setRequestType("");
        } else if(
            e.target.value === "posts" ||
            e.target.value === "users" ||
            e.target.value === "comments" ||
            e.target.value === "albums" ||
            e.target.value === "photos" ||
            e.target.value === "todos"
        ) {
            setRequestType(e.target.value);
        }
    }
    return (
        <div className="container">
            <form action="">
                <div>
                    <label htmlFor="requestType">
                        <select name="requestType" id="requestType" onChange={handleSelect}>
                            <option value="">Select Data Type</option>
                            <option value="posts">Posts</option>
                            <option value="users">Users</option>
                            <option value="comments">Comments</option>
                            <option value="albums">Albums</option>
                            <option value="photos">Photos</option>
                            <option value="todos">Todos</option>
                        </select>
                    </label>
                </div>
            </form>
            <hr />
            {
                requestType !== "" && <DataList requestType={requestType}/>
            }
        </div>
    );
}

function DataList({ requestType }: { requestType: RequestType }) {
    const data: RequestMapType[typeof requestType] = use(cacheFetchData(requestType));
    return (
        <ul>
            {data.map((item) => (
                <li key={item.id}>
                    {Object.entries(item).map(([key, value]) => (
                        <div key={key}>
                            <strong>{key}:</strong> {String(value)}
                        </div>
                    ))}
                </li>
            ))}
        </ul>
    )
}
