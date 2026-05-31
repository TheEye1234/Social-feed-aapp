import { useState,useEffect } from "react"
import axios from "axios"
const Uploadform = () => {
  const [posts, setPost] = useState(
    [{ _id: "1", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246", caption: "Beautiful" }]
  )

  useEffect(() => {
    axios.get("http://localhost:3000/posts").then(
      (res)=>{
        console.log(res.data)
        setPost(res.data.posts)
      }
    )
  },[])
  
  return (
    <div>
      
      {
        posts.length > 0 ? (posts.map((post) => (
          <div className="min-h-screen bg-gray-100 py-8" key={post._id}>
            <div className="max-w-2xl mx-auto space-y-6">

              {/* Post Card */}
              <div className="bg-white rounded-2xl shadow-md overflow-hidden" >

                {/* Header */}




                {/* Post Image */}
                <img
                  src={post.image}
                  className="w-full h-100 object-cover"
                />
                {/* Caption */}
                <div className="px-4 pb-3">
                  <p className="text-gray-700">
                    {post.caption}
                  </p>
                </div>

                {/* Actions */}


              </div>

            </div>
          </div>
        ))) : (
          <h1>
            No posts Available
          </h1>
        )
      }

    </div >
  )
}

export default Uploadform