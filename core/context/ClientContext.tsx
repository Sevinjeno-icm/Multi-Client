"use client"

import { createContext, useContext } from "react";
import { getClientConfig } from "../config/clientLoader";

const ClientContext=createContext<any>(null);

export function ClientProvider({children}:{children:React.ReactNode}){

       const client  = getClientConfig();

       return (
        <ClientContext.Provider value={client}>
          {children}
        </ClientContext.Provider>
       )

}

export function useClient() {
  return useContext(ClientContext)
}