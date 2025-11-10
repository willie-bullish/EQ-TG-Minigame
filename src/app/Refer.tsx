import toast from "react-hot-toast";
import { useFindRefererQuery } from "../redux/api/UserEndpoint";
import refer_gif from "../assets/image/refer.gif";
import VSWAPLOGO from "../assets/image/VSWAPLOGO.webp";
import ImageWithFallback from "../components/shared/ImageFallback";
import { useState } from "react";
import { IoClose } from "react-icons/io5";

const Refer = () => {
    const { data: ReferList, isFetching: ReferListLoading } = useFindRefererQuery(undefined);
    const [refer, setRefer] = useState(false);

    // const { data, isFetching } = useReferListQuery(userId);
    return (
        <div className=" p-5 relative min-h-[85vh] flex justify-center items-center flex-col pb-16">

            {
                refer === true &&
                <div className="relative z-20">
                    <dialog id="my_modal_5" open className="modal modal-bottom sm:modal-middle">
                        <div className="modal-box py-0 pb-5">
                            <div className="my-5 relative w-full flex items-center justify-center">
                                <p className="text-white text-xl text-center">Invite a fren</p>

                                <IoClose onClick={() => setRefer(false)} className="text-2xl absolute right-0 text-white" />
                            </div>

                            <div
                                onClick={() => {
                                    const referCode = ReferList?.data?.me?.ReferCode;
                                    const shareText = `Join me on Vanilla-Swap and let's earn $VSWAP together! Use my invite link to join the game. 🌟`;
                                    const shareUrl = `https://t.me/share/url?url=https://t.me/Mrwilson_bot/app?startapp=${referCode}&text=${encodeURIComponent(shareText)}`;
                                    window.location.href = shareUrl;
                                }}
                                className="w-full p-[1px] rounded-md bg-white bg-opacity-10"
                            >
                                <button className="w-full py-2 rounded-md font-roboto text-white text-xl">Send</button>
                            </div>


                            <div className="w-full p-[1px] mt-3 rounded-md bg-white bg-opacity-10" onClick={() => {
                                toast.success('refer link copyed!');
                                navigator.clipboard.writeText('https://t.me/Mrwilson_bot/app?startapp=' + ReferList?.data?.me?.ReferCode);
                            }}>
                                <button className="w-full py-2 text-white rounded-md font-roboto text-xl">Copy link</button>
                            </div>
                            <p className="font-roboto text-xl text-white font-medium text-center mt-5 cursor-pointer" onClick={() => setRefer(false)}>Close</p>
                        </div>
                    </dialog>
                </div>
            }

            <div className={`w-full `}>

                <div className="p-5 relative min-h-[40vh] flex justify-center items-center flex-col">

                    <p className="bg-gradient-to-r mb-7 from-[#EDFD5D] to-[#45FFAA] bg-clip-text text-transparent text-2xl font-bold text-center">Invite friends <span className="block">and get more $VSWAP</span></p>

                    <div className="w-fit h-fit relative mx-auto mt-0">
                        <div className="bg-gradient-to-r from-[#EDFD5D] to-[#45FFAA] blur-3xl w-full h-full absolute"></div>
                        <img src={refer_gif} alt="refer" className="size-24 relative z-10" />
                    </div>
                </div>

                <div className="mt-10 w-full">
                    <div className="my-5">
                        <p className="font-roboto text-white font-semibold text-xl mb-5">{ReferList?.data?.refer_list?.length} friend</p>
                        <div className="flex flex-col gap-3">

                            {
                                ReferListLoading ?
                                    <>
                                        <div className="w-full h-16 skeleton"></div>
                                        <div className="w-full h-16 skeleton"></div>
                                        <div className="w-full h-16 skeleton"></div>
                                        <div className="w-full h-16 skeleton"></div>
                                    </>
                                    :   
                                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                    ReferList?.data?.refer_list?.map((item: any, index: number) => (
                                        <div className="flex  justify-between items-center gap-3 " key={index}>
                                            <div className="flex items-center gap-3">
                                                <div className="size-9 bg-gray-400 rounded-full">
                                                    <ImageWithFallback name={item?.Name as string} url={`https://t.me/i/userpic/160/${item?.Username}.jpg`} />
                                                </div>
                                                <p className="font-roboto text-sm text-white">{item?.Name as string}</p>
                                            </div>
                                            <p className="font-roboto text-sm text-white">+10,000 $VSWAP</p>
                                        </div>
                                    ))
                            }

                        </div>
                    </div>
                </div>
            </div>

            <button onClick={() => setRefer(true)} className={`w-4/5 left-[50%] -translate-x-[50%] fixed bottom-24 bg-gradient-to-r from-[#EDFD5D] to-[#45FFAA] text-black font-roboto text-xl py-2 rounded-lg font-bold z-50 ${refer === true && 'hidden'}`}>Invite friends</button>
        </div>

    );
};

export default Refer;