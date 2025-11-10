import { SendTransactionRequest, useTonConnectUI } from "@tonconnect/ui-react";
import { BiDonateHeart } from "react-icons/bi";
import { useGetDonateQuery, useNewDonateMutation } from "../../redux/api/DonateEndpoint";
import { useEffect } from "react";
import toast from "react-hot-toast";

const transaction: SendTransactionRequest = {
    validUntil: Date.now() + 5 * 60 * 1000, // 5 minutes
    messages: [
        {
            address:
                "UQB4dTyVytny3L1jxdPSZTbmCnBUZ0hnW3einREKEZ8Ec6nU",
            amount: "200000000",
            // Toncoin in nanotons
        },
    ],
};

const DonateTask = () => {
    const [tonConnectUI] = useTonConnectUI();
    const [triggerNewDonate, { status }] = useNewDonateMutation(undefined);
    const { data, isFetching } = useGetDonateQuery(undefined);

    const OnclickTransection = async () => {
        try {
            const trx = await tonConnectUI.sendTransaction(transaction);
            if (trx?.boc) {
                triggerNewDonate({
                    wallet: JSON.stringify(tonConnectUI?.wallet),
                    walletAddress: tonConnectUI?.wallet?.account?.address,
                    amount: "0.2"
                })
            }
        } catch (error) {
            console.error("Error during transaction:", error);
            toast.error("Verification not complete!")
        }
    };

    useEffect(() => {
        if (status === "fulfilled") {
            toast.success("Verification Completed!");
        } else if (status === "rejected") {
            toast.error("Verification Not Successful!")
        }
    }, [status]);

    return (
        <div className="relative pb-4">
            {
                isFetching ? <>
                    <div className="flex items-center gap-3 justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-opacity-10 size-[36px] skeleton bg-white" />
                            <div className="">
                                <p className="font-ubuntu text-sm skeleton h-8 bg-opacity-20 bg-white w-36"></p>
                                <p className="font-ubuntu text-xs bg-white bg-opacity-20 w-20 mt-2 rounded-full h-5"></p>
                            </div>
                        </div>

                        <div className="w-20 h-8 bg-white bg-opacity-20 skeleton">

                        </div>
                    </div>
                    <div className="absolute bottom-0 w-[80vw] h-[1px] bg-[#EDFD5D80] bg-opacity-50 right-0"></div>
                </> :
                    <>
                        <div className="flex items-center gap-3 justify-between">
                            <div className="flex items-center gap-3">
                                <BiDonateHeart className="text-2xl text-white" />
                                <div className="">
                                    <p className="font-ubuntu text-sm text-white capitalize font-medium">Complete Verification</p>
                                    <p className="font-ubuntu text-xs text-white capitalize text-opacity-60">+1 Million $VSWAP</p>
                                </div>
                            </div>

                            <div className="">
                                {
                                    data?.data?._id ?
                                        <button className="bg-white bg-opacity-10 px-2 text-center text-white py-1 rounded-full line-clamp-1 text-opacity-50">Already Verified</button>
                                        :
                                        tonConnectUI?.connected ?
                                            <button onClick={() => OnclickTransection()} className="bg-white bg-opacity-10 px-4 text-center text-white py-1 rounded-full line-clamp-1">Complete Now</button> :
                                            <button className="bg-white bg-opacity-10 px-2 text-center text-white py-1 rounded-full line-clamp-1" onClick={() => tonConnectUI.openModal()}>Get Verified</button>
                                }
                            </div>
                        </div>
                        <div className="absolute bottom-0 w-[80vw] h-[1px] bg-[#EDFD5D80] bg-opacity-50 right-0"></div>
                    </>
            }

        </div>
    );
};

export default DonateTask;