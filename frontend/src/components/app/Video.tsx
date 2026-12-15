import Button from "../shared/Button"

const Video = () => {
    return (
        <div className="space-y-6">
            <div className="bg-black w-full h-0 relative pb-[56.25%] rounded-xl">
                <video className="w-full h-full absolute top-0 left-0"></video>
                <button className="absolute bottom-5 left-5 text-xs px-2.5 py-1 text-white rounded-sm" style={{
                    background: 'rgba(255,255,255,0.2)',

                }}>
                    Sourav Dey
                </button>
                <button className="absolute bottom-5 right-5 text-xs px-2.5 py-1 text-white rounded-sm transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110" style={{
                    background: 'rgba(255,255,255,0.2)',

                }}>
                   <i className="ri-fullscreen-line"></i>
                </button>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div className="bg-black w-full h-0 relative pb-[56.25%] rounded-xl">
                    <video className="w-full h-full absolute top-0 left-0"></video>
                    <button className="absolute bottom-2 left-2 text-xs px-2.5 py-1 text-white rounded-sm" style={{
                        background: 'rgba(255,255,255,0.2)',

                    }}>
                        Sourav Dey
                    </button>
                </div>
                <Button type="dark" icon="user-add-line">Add</Button>
            </div>
            <div className='border-b border-b-gray-300 -mx-5 my-4' />
            <div className="flex justify-between items-center">
                <div className="space-x-4">
                    <button className="bg-green-500 text-white w-12 h-12 rounded-full hover:bg-green-400 hover:text-white cursor-pointer">
                        <i className="ri-video-on-line"></i>
                    </button>
                    <button className="bg-amber-500 text-white w-12 h-12 rounded-full hover:bg-amber-400 hover:text-white cursor-pointer">
                        <i className="ri-mic-line"></i>
                    </button>
                    <button className="bg-indigo-500 text-white w-12 h-12 rounded-full hover:bg-indigo-400 hover:text-white cursor-pointer">
                        <i className="ri-tv-2-line"></i>
                    </button>


                </div>
                <Button type="danger" icon="stop-fill">End</Button>
            </div>
        </div>
    )
}

export default Video
