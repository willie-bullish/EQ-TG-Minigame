import { CiCircleInfo } from "react-icons/ci";
import { ITask } from "../admin/TaskManagement";
import NormalTaskCard from "../components/shared/NormalTaskCard";
import { useGetIncompleteTaskListQuery } from "../redux/api/TaskEndpoint";
import DonateTask from "../components/shared/DonateTask";

const taskSkelaton = <div className="relative py-4">
    <div className="flex items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
            <div className="size-8 skeleton bg-white"></div>
            <div className="">
                <p className="font-ubuntu text-sm text-white capitalize font-medium skeleton w-28 h-5 bg-white"></p>
                <p className="font-ubuntu text-xs text-white capitalize bg-opacity-60 mt-2 skeleton w-14 h-3 bg-white"></p>
            </div>
        </div>

        <div className="w-16 h-6 skeleton bg-white">
        </div>
    </div>

    <div className="absolute bottom-0 w-[80vw] h-[1px] bg-[#EDFD5D80] bg-opacity-50 right-0"></div>
</div>;

const Task = () => {
    const { data, isLoading } = useGetIncompleteTaskListQuery(undefined);
    return (
        <div className="min-h-[85vh] relative p-3">

            {
                isLoading ?
                    <div className="flex flex-col gap-3">
                        {taskSkelaton}
                        {taskSkelaton}
                        {taskSkelaton}
                        {taskSkelaton}
                    </div> :
                    <div className="">
                        <DonateTask />
                        {
                            data?.data?.length ?
                                data?.data?.map((item: ITask, index: number) => (
                                    <NormalTaskCard item={item} key={index} />
                                ))
                                :
                                <div className="flex justify-center items-center flex-col mt-0">
                                    <CiCircleInfo className="text-4xl text-white" />
                                    <p className="text-xl mt-3 font-tektur text-white">No Task!</p>
                                </div>
                        }
                    </div>
            }
        </div>
    );
};

export default Task;