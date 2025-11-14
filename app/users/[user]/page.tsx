import { promises } from "dns";
import React from "react";

export default async function page ({params} : {params : Promise<{user : string}>}){
   const {user}  = await params
   
    return (
  <div>user : {user}</div>
    )

}