"use server"

import {auth} from "@/lib/auth"

import {headers} from "next/headers"
import prisma from "@/lib/db"
import { revalidatePath } from "next/cache"
import { email, success } from "better-auth"
import { updateUser } from "better-auth/api"

export async function getUserProfile(){
    try {
        const session=await  auth.api.getSession({
            headers:await headers()
        })

        if(!session?.user){
            throw new Error("Unauthorized")
        }

        const user=await prisma.user.findUnique({
            where:{
                id:session.user.id
            },
        select:{
            id:true,
            name :true,
            email:true,
            image:true,
            createdAt:true
        }
    })

        return user
    }catch(error){
console.error("Error fetching user profile",error)
return null
    }
}

export async function updateUserProfile(data:{name ?:string; email?:string}){
   try {
    const session=await  auth.api.getSession({
            headers:await headers()
        })

        if(!session?.user){
            throw new Error("Unauthorized")
        }


        const UpdateUser=await prisma.user.update({
            where:{
                id:session.user.id
            },
            data:{
                name:data.name,
                email:data.email
            },
            select:{
                id:true,
                name :true,
                email:true
            }
        });

        revalidatePath("/dashboard/settingd","page")

        return {
            success:true,
            user:updateUser
        }
   } catch (error) {
    console.log("Error updating user profile",error)
    return {success:false,error:"Failed to update profile"}

    
   }

} 