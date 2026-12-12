"use server"

import {
    fetchUserContribution,getGithubToken
} from "@/module/github/lib/github"


import {auth} from "@/lib/auth";
import {headers} from "next/headers";
import { Octokit} from "octokit"
import prisma from "@/lib/db"

export async function getDashboardStats(){

    try{
  const session =await auth.api.getSession({
    headers:await headers(),

  })

  if(!session?.user){
    throw new Error("Unauthorized");
  }

  const token =await getGithubToken()
  const octokit=new Octokit({auth:token})


//get user github username
  const {data:user }= await octokit.rest.users.getAuthenticated() 


  //TODO:FETCH TOTAL CONNECTED REPO FROM DB;
  const totalrepos=30;

  //
  const calender=await fetchUserContribution(token,user.login);

  const totalCommits =calender?.totalContributions ||0


  const {data:pars}=await octokit.rest.search.issuesAndPullRequests({

    q:`author: ${user.login} type:pr`,
    per_page:1

  })  
  const totalPRs=prs.total_count


  //TODO :COUNT AI REVIEWS FROM DATABASE
  const totalReviews=44 


  return {
    totalCommits,
    totalPRs,
    totalReviews,
    totalrepos
  }
}catch(error){

    return {
   totalCommits:0,
    totalPRs:0,
    totalReviews:0,
    totalrepos:0
    }}


}
