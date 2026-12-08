import { Users2Icon } from "lucide-react";
const Header = () => {
  return (
    <div className='w-rull bg-gray-900 p-4 flex justify-between'>
        <div className="flex">
            <div className="bg-[#A3E635] p-4 rounded-xl text-black">
                <Users2Icon size={20} />
            </div>
            <div className="p-2">
                <h1 className="text-white text-lg font-medium">UserHub</h1>
                <p className="text-gray-400 text-sm">Management Dashboard</p>
            </div>
        </div>

        <div>
            adminPanel
        </div>
    </div>
  )
}

export default Header