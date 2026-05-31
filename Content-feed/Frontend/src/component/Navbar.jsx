import { Bell, Home, PlusSquare, Search, Menu } from "lucide-react";
import {useNavigate} from 'react-router-dom'

export default function Navbar() {
    const navigate=useNavigate()
   
  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">

        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center font-bold">
              S
            </div>

            <h1 className="text-xl font-bold hidden sm:block">
              SocialFeed
            </h1>
          </div>

          {/* Search */}
          <div className="flex gap-3">
            <button onClick={()=>{navigate("/")}}>create post</button>
            <button onClick={()=>{navigate("/feed")}}>feed</button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">

            <button className="hover:text-blue-600 transition">
              <Home size={24} />
            </button>

            <button className="hover:text-green-600 transition">
              <PlusSquare size={24} />
            </button>

            <button className="relative hover:text-red-600 transition">
              <Bell size={24} />

              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                33
              </span>
            </button>

            <img
              src="https://i.pravatar.cc/150?img=12"
              alt=""
              className="w-10 h-10 rounded-full cursor-pointer border-2 border-gray-200"
            />
          </div>

          {/* Mobile Menu */}
          <button className="md:hidden">
            <Menu size={28} />
          </button>

        </div>
      </div>
    </nav>
  );
}