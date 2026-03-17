import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


const CreatePost = () => {

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)

        axios.post('http://localhost:3000/create-post', formData)
        .then((res) => {
            navigate('/feed')
            // Optionally, you can redirect to the feed page or clear the form here
        })
        .catch((error)=>{
        console.log("Full error:", error);
        console.log("Response data:", error.response?.data);
        console.log("Status:", error.response?.status);
        })
    }

  return (
    <section className="create-post">
        <h1>Create a New Post</h1>
        <form onSubmit={handleSubmit}>
            <input type="file" name="image" accept="image/*" required />
            <input type="text" name='caption' placeholder="Caption" required />
            <button type="submit">Submit</button>
        </form>
    </section>
  )
}

export default CreatePost