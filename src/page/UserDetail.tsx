import React from 'react'
import { useParams } from 'react-router'
type Props = {
    userId: string;
}
function UserDetail() {
    const {userId} = useParams<Props>();
    return (
        <>
            <div>UserDetail</div>
            <p>{userId}</p>
        </>
    );
}

export default UserDetail
