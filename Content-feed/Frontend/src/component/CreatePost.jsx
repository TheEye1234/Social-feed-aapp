import axios from "axios"
import { useNavigate } from "react-router-dom"


const CreatePost = () => {


  const Navigate = useNavigate()


  const handlesubmit = async (e) => {

    e.preventDefault()

    const formData = new FormData(e.target)

    axios.post("http://localhost:3000/create-post",formData)
    .then((res)=>{
      console.log(res)
      Navigate("/feed")
    })
  }
  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6 space-y-6"
        onSubmit={handlesubmit}>

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Create New Post
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Upload an image and add a caption.
          </p>
        </div>

        {/* File Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Image
          </label>

          <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">


            <span className="mt-2 text-sm text-gray-500">
              Click to upload image
            </span>

            <input
              type="file"
              name="image"
              accept="image/*"
            />
          </label>
        </div>

        {/* Caption Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Caption
          </label>

          <input

            required
            name="caption"
            placeholder="Write something..."
            className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-200 cursor-pointer"
        >
          Create Post
        </button>
      </form>
    </div>

  )
}

export default CreatePost