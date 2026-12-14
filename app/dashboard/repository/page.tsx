"use client"
import React from 'react'
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ExternalLink,Star,Search } from 'lucide-react'
import { useState,useEffect,useRef } from 'react'
import { NullableDateTimeFieldUpdateOperationsInput } from '@/lib/generated/prisma/models'
import { useRepositories } from '@/module/repository/hooks/use-repositories'
import { mergeClassNames } from '@base-ui/react'
import { RepositoryListSkeleton } from '@/module/repository/components/repository-skeleton'
import { useConnectRepository } from '@/module/repository/hooks/use-connect-repository'


interface Repository{
    id:number
    name:string
    full_name:string
    description:string| null
    html_url:string
    stargazers_count:number
    language:string|null
    topics:string[]
    isConnected?:boolean

}




const RepositoryPage = () => {
const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,

}= useRepositories()

const {mutate : ConnectRepo}=useConnectRepository()

const [localConnectingId,setLocalConnecting]=useState<number|null>(null)

const [searchQuery , setSearchQuery]=useState("")
const observerTarget=useRef<HTMLDivElement>(null)

useEffect(()=>{
  const observer=new IntersectionObserver(
    (entries)=>{
      if(entries[0].isIntersecting && hasNextPage && !isFetchingNextPage){
        fetchNextPage()
      }
    },{
      threshold:0.1
    }

  )
  const currentTarget=observerTarget.current
  if(currentTarget){
    observer.observe(currentTarget)
  }

  return ()=>{
    if(currentTarget){
      observer.unobserve(currentTarget)
    }
  }
},[hasNextPage,isFetchingNextPage,fetchNextPage])


if(isLoading){
  return (
    <div className='space-y-4'>
    <div>
      <h1 className='text-3xl font-bold tracking-tight'>Repositories</h1>
      <p className='text-muted-foreground'>Manage and view all your GitHub repositories</p>
    </div></div>
  )
}





const allRepositories=data?.pages.flatMap(page=>page)|| []

const filteredRepositories=allRepositories.filter((repo:Repository)=>
repo.name.toLowerCase().includes(searchQuery.toLowerCase())||
repo.full_name.toLowerCase().includes(searchQuery.toLowerCase()))

   


  const handleConnect=(repo:Repository)=>{
    setLocalConnecting(repo.id)
    ConnectRepo(
      {owner:repo.full_name.split("/")[0],
      repo:repo.name,
      githubId:repo.id},
      {onSettled:()=>setLocalConnecting(null)}
    )
  }

  return (
    <div className='space-y-4'>
    <div>
   <h1 className="text-3xl font-bold tracking-tight"> Repositories</h1>
   <p className='text-muted-foreground'>Manage and view all your Github repositories</p>


   </div>

   <div className="relative w-full">
    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />

    <input
        placeholder="Search repositories..."
        className="pl-8 w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
    />
</div>

   <div className='grid gap-4'>
    {
      filteredRepositories.map((repo:any)=>(
        <Card key={repo.id} className='hover:shadow-md transition-shadow'>
          <CardHeader>
            <div className='flex items-start justify-between'>
              <div className='space-y-2 flex-1'>
                <div className='flex items-center gap-2'>
                  <CardTitle className='text-lg'>{repo.name}</CardTitle>
                  <Badge variant="outline">{repo.language|| "Unknown"}</Badge>
                  {repo.isConnected && <Badge variant="secondary">Connected</Badge>}
                  
                </div>
                <CardDescription>{repo.descriptiom}</CardDescription>
              </div>
              <div className='flex gap-2'>
                <Button variant="ghost" size="icon" asChild>
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className='h-4 w-4'/>
                  </a>

                </Button>
                <Button onClick={()=>handleConnect(repo)}
                disabled={localConnectingId===repo.id || repo.isConnected}
                variant={repo.isConnected ? "outline": "default"}>

                  {localConnectingId===repo.id ? "Connecting...": repo.isConnected ? "Connected": "Connect"}

                </Button>
              </div>
            </div>
          </CardHeader>
<CardContent>

</CardContent>
        </Card>
      ))
    }
   </div>
   <div ref={observerTarget} className='py-4'>
    {isFetchingNextPage && <RepositoryListSkeleton/>}
    {!hasNextPage && allRepositories.length>0 && (
      <p className='text-center text-muted-foreground'>NO More Repositories</p>
    )}
   </div>
   </div>
  )
}

export default RepositoryPage