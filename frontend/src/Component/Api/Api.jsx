import React, { useEffect, useState } from 'react'
import "./App.css"



 

export default function Api() {


const [page,setpage]=useState(1)
const [a,b] = useState([])


const fetchData=
async ()=>{
    try{ const res=  await fetch(`http://localhost:3000/?limit=2&page=${page}`)
     const r=await res.json()
     b(r)}

    catch(e){
      console.log(err);  
    }
}

    useEffect(()=>{
     fetchData()  
    },[page])



  return(
    <>
   <div className='name'>
   {  
    a.map((ele,i)=>{return <h1 style={{color:"aqua",backgroundColor:"black",height:"5rem",width:"7rem",borderRadius:"1rem",paddingTop:"2rem",textAlign:"center"}} key={i}>{ele.fname}</h1> })
   }</div>


    <div className='r'>
          <button onClick={()=>{setpage((pre)=>{return pre-1})}} disabled={page===1?true:false}>prev</button>   
         <button>{page}</button>
           <button onClick={()=>{setpage((pre)=>{ return pre+1})}} disabled={page===5?true:false}>Next</button> 
    </div>
 
  </>
  )
}
