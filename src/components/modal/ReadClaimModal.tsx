import { useForm } from "react-hook-form";
import { useClaimTaskRewardsMutation } from "../../redux/api/TaskEndpoint";
import { ITask } from "../../admin/TaskManagement";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { SerializedError } from "@reduxjs/toolkit";

const ReadClaimModal = ({ setClaim, readClaim, item }: { setClaim: React.Dispatch<boolean>, readClaim: boolean, item: ITask }) => {

    const { register, handleSubmit } = useForm();
    const [TriggerTaskRewards, { status, isLoading, data, error }] = useClaimTaskRewardsMutation();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const HandleUpdateUserInfo = (e: any) => {
        TriggerTaskRewards({
            ...e,
            taskId: item?._id
        });
        setClaim(false);
    };

    useEffect(() => {
        let toastId;

        if (isLoading === false) {
            if (status === "fulfilled") {
                toast.success(data?.message, { id: toastId })
            } else if (status === "rejected") {
                if ('data' in error) {
                    // Handle FetchBaseQueryError
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    const fetchError: any = error as FetchBaseQueryError;
                    toast.error(fetchError.data?.errorMessage, { id: toastId });
                } else {
                    // Handle SerializedError or unknown cases
                    const serializedError = error as SerializedError;
                    toast.error(serializedError.message || "An error occurred", { id: toastId });
                }
            }
        }
    }, [status, isLoading])

    const answere_array = [];
    answere_array.push(item?.answer);
    answere_array.push(item?.context);
    answere_array.push(item?.invite);
    answere_array.push(item?.earn);

    function shuffleArray(array: []) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]]; // Swap elements
        }
        return array;
    }

    const randomArray = shuffleArray(answere_array as []);
    console.log(randomArray);
    return (
        <div>
            <dialog id="my_modal_1" className="modal modal-bottom sm:modal-middle" open={readClaim}>
                <div className="modal-box bg-[#7FC38B]">
                    <form onSubmit={handleSubmit(HandleUpdateUserInfo)} className="">
                        <div className="">
                            <span className="label-text text-black font-poppins font-bold">Question?</span>
                            <p className="text-sm font-ubuntu text-black">{item?.question}</p>
                        </div>
                        <label className="form-control w-full max-w-xs my-10">
                            <div className="label">
                                <span className="label-text text-black font-poppins font-bold">Pick the correct answer?</span>
                            </div>
                            
                            <div className="flex flex-col gap-3">
                                {
                                    randomArray.map((item, index) => (
                                        <label key={index} className="radio-label flex items-center gap-2 text-white font-poppins">
                                            <input type="radio" {...register("answer")}  className="radio border-white w-9 bg-green-500 checked:bg-green-500" />
                                            {item}
                                        </label>
                                    ))
                                }
                            </div>

                        </label>

                        <div className="flex justify-between items-center gap-3 mt-3">
                            <button type="submit" className="bg-white text-black font-bold font-tektur p-2 w-full rounded-lg flex-1">Submit</button>
                            <button type="button" onClick={() => setClaim(false)} className="bg-white text-black font-bold font-tektur p-2 w-full rounded-lg flex-1">Cancel</button>
                        </div>
                    </form>
                </div>
            </dialog>
        </div>
    );
};

export default ReadClaimModal;