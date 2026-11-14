import { useState } from "react";
import { NavLink } from "react-router";

function User() {
    const [userId, setUserId] = useState("");
    const [isDisabled, setIsDisabled] = useState(true);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if(e.target.value !== "") {
            setUserId(e.target.value);
            setIsDisabled(false);
        }else{
            setIsDisabled(true);
        }

    };
    return (
        <>
            <div>User</div>
            <p>{userId}</p>
            <div>
                <label htmlFor="userId">
                    <span>User Id :  </span>
                    <input type="string" id="userId" name="userId" onChange={handleChange} />
                </label>
                <div>
                    {isDisabled
                    ?
                        <span>Go to Detail</span>
                    :
                        <NavLink
                            style={style.isIdInput}
                            to={`userDetail/${userId}`}
                            aria-disabled
                        >
                            Go to Detail
                        </NavLink>
                    }
                </div>
            </div>
        </>
    );
}

export default User;

const style: Record<"isIdInput", React.CSSProperties > = {
    isIdInput: {

    }
};
