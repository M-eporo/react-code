import React from 'react'
import { useParams } from 'react-router';
type Props = {
    serviceId: string;
    productId: string;
};

function ServiceDetail() {
    const { serviceId, productId } = useParams<Props>();
    return (
        <>
            <div>ServiceDetail</div>
            <p>{serviceId}</p>
            <p>{productId}</p>
        </>
    );
}

export default ServiceDetail
