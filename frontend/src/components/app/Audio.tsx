import Button from "../shared/Button"
import Card from "../shared/Card"

const Audio = () => {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                <Card title="Sourav Dey">
                    <div className="flex flex-col items-center">
                        <img src="/images/avt.avif" alt="avt" className="w-40 h-40 rounded-full object-cover"/>
                    </div>
                </Card>
                <Card title="Sudipta Chakraborty">
                    <div className="flex flex-col items-center">
                        <img src="/images/avt.avif" alt="avt" className="w-40 h-40 rounded-full object-cover"/>
                    </div>
                </Card>
            </div>
            <div className='border-b border-b-gray-300 -mx-5 my-4' />
            <div className="flex justify-between items-center">
                <div className="space-x-4">
                    <button className="bg-amber-500 text-white w-12 h-12 rounded-full hover:bg-amber-400 hover:text-white cursor-pointer">
                        <i className="ri-mic-line"></i>
                    </button>
                </div>
                <Button type="danger" icon="stop-fill">End</Button>
            </div>
        </div>
    )
}

export default Audio
