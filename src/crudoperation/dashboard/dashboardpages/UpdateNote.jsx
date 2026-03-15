import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { axiosInstance } from '../../components/axios/axiosInstance'

const UpdateNote = () => {
     const [formdata,setformdata]=useState({
            title:"",
            description:"",
            tags:""
        })
        const {userid,noteid}=useParams()
    
         const navigate=useNavigate()

         const fdata=async (params) => {
            const {data}=await axiosInstance.get(`/notes/${noteid}`)
            console.log(data)
            setformdata(data)
            
         }

         useEffect(()=>{
             fdata()
           },[])

          const handleInput=(e)=>{
       const {name,value}=e.target
       setformdata({...formdata,[name]:value})
    }

    const handleForm=async(e)=>{
        e.preventDefault()
        const {title,description,tags}=formdata
        if(!title || !description || !tags){
             toast.error("All fileds are required",{position:"top-center"})
              return
        }

        const {data}=await axiosInstance.put(`/notes/${noteid}`,formdata)
         console.log(data)
         toast.success("update successfully",{position:"top-right"})

         setformdata({
            title:"",
            description:"",
            tags:""
         })

         navigate(`/dashboard/allnotes/${userid}`)

    }

  
    
  return ( 
  
  <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Add Update Note</h2>
      
      <form className="space-y-4" onSubmit={handleForm}>
        <div>
          <label className="block text-gray-700 mb-1" htmlFor="title">
            Title
          </label>
          <input
            type="text"
            id="title"
            name='title'
            onChange={handleInput}
            value={formdata.title}
            placeholder="Enter note title"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-1" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name='description'
            value={formdata.description}
            onChange={handleInput}
            placeholder="Enter note description"
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          ></textarea>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-gray-700 mb-1" htmlFor="tags">
            Tags
          </label>
          <input
            type="text"
            id="tags"
            name='tags'
            value={formdata.tags}
            onChange={handleInput}
            placeholder="Enter tags separated by commas"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700"
           >
           <Link to={`/dashboard/allnotes/${userid}`}>Cancel</Link>
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold"
          >
            Update Note
          </button>
        </div>
      </form>
    </div>
  )
}

export default UpdateNote
