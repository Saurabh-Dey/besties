import Avatar from "../shared/Avatar"
import Button from "../shared/Button"
import Input from "../shared/Input"

const Chat = () => {
    return (
        <div>
            <div className="h-[600px] overflow-auto space-y-12">
                {
                    Array(20).fill(0).map((item, index) => (
                        <div className="space-y-12" key={index}>
                            <div className="flex gap-4 items-start">
                                <Avatar image="/images/avt.avif" size="md" />
                                <div className="relative bg-rose-100 px-4 py-2 rounded-lg flex-1 text-pink-500 border border-rose-100">
                                    <h1 className="font-medium text-black">Sourav Dey</h1>
                                    <label>
                                        Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rem, quia?
                                    </label>
                                    <i className="ri-arrow-left-s-fill absolute top-0 -left-5 text-4xl text-rose-100"></i>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="relative bg-violet-100 px-4 py-2 rounded-lg flex-1 text-blue-500 border border-violet-100">
                                    <h1 className="font-medium text-black">Sourav Dey</h1>
                                    <label>
                                        Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rem, quia?
                                    </label>
                                    <i className="ri-arrow-right-s-fill absolute top-0 -right-5 text-4xl text-violet-100"></i>
                                </div>
                                <Avatar image="/images/avt.avif" size="md" />
                            </div>
                        </div>
                    ))
                }

            </div>
            <div className="p-3">
                <div className="flex items-center gap-4">
                    <form className="flex gap-4 flex-1">
                        <Input name="message" placeholder="Type your message here"/>
                        <Button type="secondary" icon="send-plane-fill"></Button>
                    </form>
                   <button className="w-12 h-12 bg-rose-100 text-rose-500 rounded-full hover:bg-rose-400 hover:text-white cursor-pointer">
                        <i className="ri-attachment-2"></i>
                   </button>
                </div>
            </div>
        </div>
    )
}

export default Chat
