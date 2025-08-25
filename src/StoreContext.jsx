import { createContext, useEffect, useState } from "react";
export const  StoreContext=createContext(null);


const StoreContextProvider=(props)=>{

    const url="https://backendfinalb32.onrender.com";
    const [token,setToken]=useState("");
    console.log('token is:');
    console.log(token)


    const contextValue={
        token,
        url,
        setToken
    }

    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )

}


export {StoreContextProvider}
