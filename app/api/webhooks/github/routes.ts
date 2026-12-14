import { Message } from "@/components/ui/message";
import { NextRequest,NextResponse } from "next/server";

export async function POST(req:NextRequest){
    try{
     const body =await req.json();
     const event =req.headers.get("x-github-event");
console.log(`Recieved Github event ${event}`)
     if(event==="ping"){
        return NextResponse.json({message:"pong"},{status:200})

     }

     //TODO: HANDLE LATER

     return NextResponse.json({message:"Event Processes"},{status:200})



    }
    catch(error){
        console.error("Error processing webhook",error)
        return NextResponse.json({error:"Internal Server Error"},{status:500})

    }
}