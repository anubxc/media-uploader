import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Feed = () => {

    const [posts, setPosts] = useState([])

    useEffect(() => {
        axios.get('http://localhost:3000/posts')
        .then((res) => {

            setPosts(res.data.posts)

        })
        .catch((err) => {
            console.error('Error fetching posts:', err)
        })  
    }, [])

    return (
        <section className="feed-section">
            {
                posts.length > 0 ? (
                    posts.map(post => (
                        <div key={post._id} className="post">
                            <img src={post.image} alt={post.caption} />
                            <p>{post.caption}</p>
                        </div>
                    ))
                )
               : (
                    <p>No posts available. Create a new post to see it here!</p>
                ) 
            }   
        
    </section>
    )
}

export default Feed