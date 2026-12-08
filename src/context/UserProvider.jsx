import { useState } from "react";
import  UserContext  from "./userContext";

function UserProvider({ children }) {

  const [openContact, setOpenContact] = useState(false);
  

  

//   return savedUser ? JSON.parse(savedUser) : null;

  return (<>
            
        <UserContext.Provider value={{ openContact, setOpenContact }}>
        {children}
        </UserContext.Provider>
    </>
  );
}

export default UserProvider;