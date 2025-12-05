import { getUser } from '@/lib/auth'
import React from 'react'
import UserMetaCardClientComponent from './userMetaCardClientComponent';
import pool from '@/lib/db';
export default async function UserMetaCard({data}) {

 



  
  return (
    <>
<UserMetaCardClientComponent data={data}/>
    </>
  )
}
