import {http } from "@/utils"
export interface Docs {
    id: number | string
    title: string
    content: any
    created_at: string
    updated_at: string
    nickname: string
    userId:string
    updatedAt:string
    code:string
    collaboratorId:number[]
}
const getDocsAPI = ()=>{
    return http<Docs[]>({
        url:'/docs',
        method:'GET'
    })
}
export default getDocsAPI