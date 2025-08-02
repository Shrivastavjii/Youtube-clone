import {useState,createContext,useContext} from 'react'

const utilsContext=createContext()

export const UtilsContextProvider=({children})=>{

    const[isSidebar,setIssidebar]=useState(false)
    const[mobileShow,setMobileshow]=useState(false)

    return <utilsContext.Provider value={{isSidebar,setIssidebar,mobileShow,setMobileshow}}>
       {children}
    </utilsContext.Provider>
}


 export const useUtil=()=> useContext(utilsContext);
