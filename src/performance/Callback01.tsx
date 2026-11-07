import { memo, useCallback, useState } from 'react'
import styles from "@styles/performance.module.css";

type Theme = "dark" | "light";
type PostData = {
    orderDetails: ShippingData,
    referrerId: string,
};
function post(url: string, data: PostData) {
    console.log("POST / " + url);
    console.log(data);
}

type ProductProps = {
    productId: string;
    referrerId: string;
    theme: Theme;
}
const ProductPage = ({ productId, referrerId, theme }: ProductProps) => {
    const handleSubmit: SubmitFn = useCallback((orderDetails: ShippingData) => {
        post("/post/" + productId + "/buy", {
            referrerId,
            orderDetails,
        });
    }, [productId, referrerId]);

    return (
        <div className={styles[theme]}>
            <ShippingForm onSubmit={handleSubmit} />
        </div>
    )
};

type ShippingData = {
    city: string;
    street: string;
    zipCode: string;
    count: number;
};
type SubmitFn = (orderDetails: ShippingData) => void;
type ShippingFormProps = { onSubmit: SubmitFn }

const ShippingForm = memo(
    function ShippingForm(
        { onSubmit }: ShippingFormProps
    ) {
    const [count, setCount] = useState(1);
    console.log("Artificially Slow Rendering ShippingForm");
    let startTime = performance.now();
    while(performance.now() - startTime < 500) {}

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const orderDetails: ShippingData = {
            street: String(formData.get('street') ?? ''),
            city: String(formData.get('city') ?? ''),
            zipCode: String(formData.get('zipCode') ?? ''),
            count
        };
        console.log(orderDetails);
        onSubmit(orderDetails);
    };

    return (
        <form onSubmit={handleSubmit} action="">
            <p><b>Note: <code>ShippingForm</code> is artificially slowed down</b></p>
            <label htmlFor="">
                Number of items:
                <button onClick={() => setCount(prev => prev + 1)}>+</button>
                <p>{count}</p>
                <button onClick={() => setCount(prev => prev - 1)}>-</button>
            </label>
            <label htmlFor="">
                Street:
                <input type="text" name="street" />
            </label>
            <label htmlFor="">
                City:
                <input type="text" name="city" />
            </label>
            <label htmlFor="">
                Postal code:
                <input type="text" name="zipCode" />
            </label>
            <button type="submit">Submit</button>
        </form>
    )
});

export default function Callback01() {
    const [isDark, setIsDark] = useState(false);
    return (
        <>
            <label htmlFor="">
                <input
                    type="checkbox"
                    checked={isDark}
                    onChange={(e) => setIsDark(e.target.checked)}
                />
                Dark Mode
            </label>
            <hr />
            <ProductPage
                referrerId="wizard_of_oz"
                productId="123"
                theme={isDark ? 'dark' : 'light'}
            />
        </>
    )
}
