import { Button } from "@repo/ui/button";
import { Input } from "@repo/ui/input";


export default function Chatroom(){

    return <div style={{
        width:"100vw",
        height:"100vh",
        display:"flex",
        justifyContent:"center",
    }}>
    <div style={{
        width:"100vw",
        backgroundColor:"gray",
        display:"flex",
        justifyContent:"space-between",
        flexDirection:"column"
    }}>
        Chat room
        <div>
            <Input Placeholder="message....."/>
            <Button character="send message"></Button>
        </div>

    <div>
        end
    </div>
    </div>
    </div>
}