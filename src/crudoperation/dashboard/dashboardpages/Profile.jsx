import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const Profile = () => {
  const {userid}=useParams()
   const [user,setUser]=useState(null)
const navigate=useNavigate()
  const fdata = async()=> {
    const {data}=await axios.get(`http://localhost:3000/users/${userid}`)
    setUser(data)
    console.log(data)

  }

  useEffect(()=>{
    fdata()
  },[])

  const deleteUser= async()=>{
    const {data}= await axios.delete(`http://localhost:3000/users/${userid}`)
    navigate('/')
    localStorage.removeItem("jwt_token")
  }
  return (
   <div className='w-full h-full  flex items-center bg-blue-50 justify-center'>
  <div className='w-85 h-85 shadow-gray-400 rounded-3xl bg-white shadow-sm'>
    
    <div className='p-5 flex flex-col items-center justify-center'>

      <div className='w-35 h-35 rounded-full border-4 border-blue-200 flex items-center justify-center text-2xl'>
        profile
      </div>

      <div className='mt-4 text-center'>
        <h1 className='text-3xl font-bold capitalize'>{user?.username}</h1>
        <p className='text-gray-700 mt-1'>Age: {user?.age}</p>
        <p className='text-gray-700'>Email: {user?.email}</p>
      </div>

      <div className='flex gap-4 mt-3'>
        <button className='px-4 py-2 bg-blue-500 text-white rounded-lg cursor-pointer'>
          <Link to={`/dashboard/updateprofile/${userid}`}>Update Profile</Link>
        </button>

        <button className='px-4 py-2 bg-red-500 text-white rounded-lg cursor-pointer' onClick={deleteUser}>
          Delete Profile
        </button>
      </div>

    </div>

  </div>
</div>
  )
}

export default Profile
