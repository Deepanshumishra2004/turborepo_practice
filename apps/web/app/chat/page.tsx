"use client"

import {useRouter} from "next/navigation";

export default function Chatdashboard(){

    const router = useRouter();

    return <div>
        <button onClick={()=>{
            router.push("/chatroom/123213")
        }}>

            chat room
        </button>
    </div>
}