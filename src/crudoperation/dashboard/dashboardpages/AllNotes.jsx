import axios from 'axios'
import React, { Fragment, useEffect, useState } from 'react'
import NoteCard from './NoteCard'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { axiosInstance } from '../../components/axios/axiosInstance'

const AllNotes = () => {
    const [allnotes,setAllnotes]=useState(null)
    const {userid}=useParams()
    const fetchallnotes=async()=>{
        try {
            const {data}=await axiosInstance.get("/notes")
             const filterData=data.filter((note)=>note.userid===userid)
            setAllnotes(filterData)
        } catch (error) {
             toast.error("Something went wrong",{position:"top-center"})
            console.log(error)
        }
    }

    useEffect(()=>{
       fetchallnotes()
    },[])

      const deleteCard=async(noteid)=>{
      try {
        const {data }=await axiosInstance.delete(`/notes/${noteid}`)
       fetchallnotes()
      } catch (error) {
        console.log("error")
      }
     
    }
  return (
    <div className='w-full h-auto   flex flex-wrap'>
      {/* <div className="w-[50%] h-[50%] bg-amber-50">
        <p>{allnotes.title}</p>
        <p>{allnotes.description}</p>

        <p>{allnotes.tags}</p>
      </div> */}
      {
        allnotes?.map((notes,index)=>{
            return (
                <Fragment key={index}>
                    <NoteCard data={notes} deleteCard={deleteCard}/>
                </Fragment>
            )
        })
      }
    </div>
  )
}

export default AllNotes
