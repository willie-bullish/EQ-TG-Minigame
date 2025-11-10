
import { usePointTableQuery } from "../redux/api/UserEndpoint";
import { useClaimFarmingMutation, useGetFarmingStatusQuery, useStartFarmingMutation } from "../redux/api/FarmingEndpoint";
import { useEffect, useRef, useState } from "react";
import VSWAPLOGO from "../assets/image/VSWAPLOGO.webp";
import ImageWithFallback from "../components/shared/ImageFallback";
import { Link } from "react-router-dom";

const formatRank = (rank: number) => {
    if (rank >= 1e9) {
        return (rank / 1e9).toFixed(2) + 'B'; // Billion
    } else if (rank >= 1e6) {
        return (rank / 1e6).toFixed(2) + 'M'; // Million
    } else if (rank >= 1e3) {
        return (rank / 1e3).toFixed(2) + 'K'; // Thousand
    }
    return rank; // Return as is if less than 1000
};

const Home = () => {
    const { data: PointTableData, isFetching: PointTableLoading } = usePointTableQuery(undefined);
    const { data: FarmingDataStatus, isFetching: FarmingDataLoading } = useGetFarmingStatusQuery(undefined);
    const [StartFarming] = useStartFarmingMutation();
    const [ClaimFarming] = useClaimFarmingMutation();
    const [percentage, setPercentage] = useState(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null); // Ref to store the interval

    // Function to format time into hh:mm:ss format
    const formatTime = (seconds: number): string => {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');

        return `${h}h ${m}m ${s}s`;
    };


    // Function to calculate percentage of time remaining
    const calculatePercentage = (timePassed: number, totalTime: number): number => {
        return (timePassed / totalTime) * 100;
    };

    useEffect(() => {
        if (FarmingDataStatus?.data?.farm?.createdAt && FarmingDataStatus?.data?.farm?.farmingEndTime) {
            const createdAtTimestamp = new Date(FarmingDataStatus.data.farm.createdAt).getTime();
            const farmingEndTime = parseInt(FarmingDataStatus.data.farm.farmingEndTime);
            const totalFarmingTime = (farmingEndTime - createdAtTimestamp) / 1000; // Total time in seconds

            let secondsPassed = Math.floor((Date.now() - createdAtTimestamp) / 1000);

            intervalRef.current = setInterval(() => {
                secondsPassed++;
                const timeLeft = totalFarmingTime - secondsPassed;

                // Update the farming percentage and time left in the UI
                const percentageLeft = calculatePercentage(secondsPassed, totalFarmingTime);
                const timeLeftFormatted = formatTime(timeLeft);

                setPercentage(percentageLeft); // Update the state with the calculated percentage (as a number)

                if (document.getElementById('countdown')) {
                    document.getElementById('countdown')!.textContent = `${Number(secondsPassed * 0.0346875).toFixed(2)}`;
                }
                if (document.getElementById('percentage')) {
                    document.getElementById('percentage')!.style.width = `${percentageLeft}%`;
                }
                if (document.getElementById('time-left')) {
                    document.getElementById('time-left')!.textContent = `${timeLeftFormatted.slice(0, 8)}`;
                }

                // Stop the countdown when time is up
                if (secondsPassed >= totalFarmingTime) {
                    clearInterval(intervalRef.current!);
                    if (document.getElementById('countdown')) {
                        document.getElementById('countdown')!.textContent = "Claim 9999";
                    }
                }
            }, 1000);

            return () => {
                if (intervalRef.current) {
                    clearInterval(intervalRef.current); // Cleanup the interval on unmount
                }
            };
        }
    }, [FarmingDataStatus]);

    return (
        <div className="p-3 relative min-h-[85vh]">
            {
                PointTableLoading ?
                    <div className="bg-[#EDFD5D26] p-3 h-16 skeleton rounded-xl flex justify-between items-center">
                        <div className="flex gap-3 items-center">
                        </div>
                    </div>
                    :
                    <Link to={'/task'} className="bg-[#EDFD5D26] p-3 rounded-xl flex justify-between items-center">
                        <div className="flex gap-3 items-center">
                            <img src={VSWAPLOGO} className="size-12" alt="ring" />
                            <div className="">
                                <p className="font-ubuntu text-xl text-white font-medium">GET VERIFIED NOW!</p>
                                <p className="font-ubuntu text-sm text-[#FFFFFFB2] font-medium">Complete tasks for more $VSWAP</p>
                            </div>
                        </div>
                    </Link>
            }

            {
                PointTableLoading ?
                    <div className="flex justify-center items-center flex-col my-10">
                        <div className="bg-white size-16 rounded-lg pt-[1px] skeleton">
                            <img src={`https://t.me/i/userpic/160/${PointTableData?.data?.points.userId?.Username}.jpg`} alt="avatar" className="w-full h-full rounded-lg bg-gray-400"></img>
                        </div>
                        <p className="my-5 font-ubuntu text-2xl bg-white w-40 h-8 skeleton font-medium capitalize"></p>

                        <div className="flex items-center justify-center gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="43" height="44" viewBox="0 0 43 44" fill="none">
                                <path fillRule="evenodd" clipRule="evenodd" d="M1.42098 21.3491C1.42098 10.3621 10.3276 1.45546 21.3146 1.45546C32.3015 1.45546 41.2082 10.3621 41.2082 21.3491C41.2082 26.8367 38.9862 31.8054 35.3928 35.4046L31.1748 31.4208C33.6307 28.8525 34.9155 25.3024 34.8137 21.3309C34.6037 13.1419 28.4563 7.13936 20.6042 7.13936C15.3256 7.13936 12.1093 9.98621 10.2438 12.7844C9.31481 14.1779 8.71385 15.5664 8.34495 16.6039C8.1601 17.1238 8.03243 17.5587 7.95044 17.8661C7.90942 18.02 7.87976 18.1422 7.86005 18.2275C7.85019 18.2701 7.84281 18.3036 7.83773 18.3272L7.83182 18.3551L7.83012 18.3634L7.82957 18.3661L7.82938 18.3671C7.8293 18.3674 7.82923 18.3678 8.52592 18.5071L7.82923 18.3678L7.65927 19.2176H8.52592H29.8405V17.7966H9.44769C9.51099 17.5876 9.58908 17.3464 9.68381 17.08C10.0254 16.1192 10.579 14.8434 11.4262 13.5726C13.1131 11.0421 15.9359 8.56034 20.6042 8.56034C27.6629 8.56034 33.2023 13.9256 33.3932 21.3673C33.4866 25.0105 32.3094 28.1818 30.1417 30.4452L27.4864 27.9374L26.9844 27.4633L26.4962 27.9516L23.6543 30.7935L23.1373 31.3105L23.6688 31.8124L25.3639 33.4133C23.9445 33.8824 22.3531 34.1378 20.6042 34.1378C15.9282 34.1378 13.1056 31.6557 11.4208 29.1258C10.5746 27.8552 10.0224 26.5795 9.68196 25.6189C9.58743 25.3522 9.50957 25.1107 9.4465 24.9015H29.8405V23.4805H8.52592H7.66045L7.82904 24.3294L8.52592 24.191C7.82904 24.3294 7.82911 24.3298 7.82919 24.3302L7.82939 24.3311L7.82993 24.3338L7.83162 24.3421L7.83749 24.3701C7.84254 24.3937 7.84987 24.4271 7.85968 24.4698C7.87928 24.5551 7.90878 24.6773 7.9496 24.8312C8.03121 25.1387 8.15834 25.5736 8.3426 26.0935C8.71033 27.1312 9.30989 28.5198 10.2381 29.9135C12.1019 32.7122 15.3184 35.5588 20.6042 35.5588C22.7868 35.5588 24.7719 35.1892 26.5213 34.5064L30.9957 38.7322C28.1304 40.3314 24.8289 41.2426 21.3146 41.2426C10.3276 41.2426 1.42098 32.336 1.42098 21.3491ZM32.0753 39.7519L36.4576 43.8907L37.4332 42.8576L33.3142 38.9674C34.0393 38.4726 34.7323 37.9342 35.3895 37.3559L39.2995 41.0487L40.2752 40.0157L36.4263 36.3806C40.2599 32.5266 42.6291 27.2145 42.6291 21.3491C42.6291 9.57735 33.0863 0.0344887 21.3146 0.0344887C9.54286 0.0344887 7.62939e-06 9.57735 7.62939e-06 21.3491C7.62939e-06 33.1208 9.54286 42.6636 21.3146 42.6636C25.2397 42.6636 28.917 41.6027 32.0753 39.7519ZM34.3516 36.3758C33.6896 36.9506 32.9892 37.4825 32.2548 37.9669L27.9168 33.8699C28.7176 33.4479 29.4581 32.953 30.1334 32.3919L34.3516 36.3758ZM27.0127 29.4446L29.0917 31.408C28.4093 31.9572 27.6499 32.4354 26.8173 32.8315L25.176 31.2813L27.0127 29.4446Z" fill="white" />
                            </svg>
                            <p className="my-5 font-ubuntu text-2xl bg-white w-20 h-8 skeleton font-medium capitalize"></p>
                        </div>
                    </div>
                    :
                    <div className="flex justify-center items-center flex-col my-10">
                        <div className="bg-gradient-to-b from-[#EDFD5D] to-[#FFFFFF] size-16 rounded-lg pt-[1px] relative">
                            {/* <div className="w-full h-full rounded-lg bg-gray-400"></div> */}
                            {/* <img src={`https://t.me/i/userpic/160/${PointTableData?.data?.points?.points.userId?.Username}.jpg`} alt="avatar" className="w-full h-full rounded-lg bg-gray-400"></img> */}
                            <ImageWithFallback name={PointTableData?.data?.points?.userId?.Username} url={`https://t.me/i/userpic/160/${PointTableData?.data?.points?.userId?.Username}.jpg`} />
                            <div className="absolute h-5 w-full text-white backdrop-blur-lg rounded-b-lg  bottom-0 bg-black bg-opacity-60 flex justify-center items-center">    #{formatRank(Number(PointTableData?.data?.rank))}                            </div>
                        </div>
                        <p className="my-5 font-ubuntu text-2xl text-white font-medium capitalize">{PointTableData?.data?.points?.userId?.Username}</p>

                        <div className="flex items-center justify-center gap-0">
                            <img src={VSWAPLOGO} width="40" height="40"></img>
                            <p className="my-5 font-ubuntu text-4xl text-white font-medium capitalize">{PointTableData?.data?.points?.point}</p>

                        </div>
                    </div>
            }

            <div className="absolute bottom-0 w-[90%] left-[50%] -translate-x-[50%]">
                {
                    FarmingDataLoading ?
                        <div onClick={() => StartFarming(undefined)} className="bg-[#EDFD5D] rounded-xl border-black border flex justify-center items-center p-5">
                            <p className="font-ubuntu text-xl text-black capitalize font-medium">Loading...</p>
                        </div>
                        :
                        FarmingDataStatus?.data?.isPass === true && FarmingDataStatus?.data?.farm?.claim === true ? (
                            <div className="border-b-[6px] border-l-[6px] border border-t-0 border-r-0 border-gray-500 rounded-2xl">
                                <div onClick={() => StartFarming(undefined)} className="bg-[#FFF] border-green-500 border-t-0 border-r-0 border rounded-xl flex justify-center items-center p-5">
                                    <p className="font-ubuntu text-xl text-black capitalize font-medium">START MINING SESSION</p>
                                </div>
                            </div>
                        ) : FarmingDataStatus?.data?.isPass === true && FarmingDataStatus?.data?.farm?.claim === false ? (
                            <div onClick={() => ClaimFarming(FarmingDataStatus?.data?.farm?._id)} className="bg-[#EDFD5D] rounded-xl border-black border flex justify-center items-center p-5">
                                <div className="flex justify-center items-center gap-1">
                                    <span className="font-ubuntu text-xl text-black capitalize font-medium">ClAIM</span>
                                    <img src={VSWAPLOGO} className="size-7" alt="VSWAPLOGO" />
                                    <span className="font-ubuntu text-xl text-black capitalize font-medium">9999</span>
                                    <span className="font-ubuntu text-xl text-black capitalize font-medium">$VSWAP</span>
                                </div>
                            </div>

                        ) : (

                            <div className="p-5 border-[#EDFD5D99] border rounded-lg">
                                <div className="relative w-full flex justify-center items-center z-50">
                                    <div className="flex justify-between items-center gap-0.5 text-[#EDFD5DB2]">
                                        <span className="font-ubuntu text-xl  capitalize font-medium">MINING</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="45" viewBox="0 0 514.000000 514.000000" preserveAspectRatio="xMidYMid meet">
                                        <g filter="#58976F"></g> 
                                        <g transform="translate(0.000000,514.000000) scale(0.100000,-0.100000)" fill="58976F" stroke="none"> <path d="M2632 4826 c21 -30 32 -60 36 -94 4 -44 1 -52 -29 -86 -18 -21 -67 -60 -109 -87 -42 -27 -95 -68 -117 -92 -30 -32 -54 -47 -90 -56 -152 -40 -251 -86 -337 -156 l-56 -45 -33 17 c-21 12 -54 17 -97 17 -163 -1 -289 -149 -240 -280 13 -33 78 -96 83 -81 2 6 -8 21 -21 32 l-25 21 32 13 c25 11 34 11 46 1 12 -10 15 -10 15 4 0 9 6 16 14 16 19 0 29 -17 16 -25 -5 -3 -10 0 -10 7 0 9 -3 9 -10 -2 -14 -22 -12 -30 8 -24 14 5 14 4 2 -4 -10 -8 -19 -7 -29 1 -8 7 -17 12 -20 12 -3 0 -5 3 -4 7 4 12 -15 10 -22 -2 -3 -5 -1 -10 5 -10 6 0 8 -5 4 -12 -4 -7 -3 -8 4 -4 7 4 12 1 12 -6 0 -11 2 -10 9 0 7 11 9 10 15 -3 3 -9 10 -13 16 -10 5 3 10 -1 10 -9 0 -19 -17 -30 -25 -16 -8 13 -35 13 -35 0 0 -6 10 -15 23 -21 l23 -10 -20 -92 c-20 -86 -24 -95 -77 -152 -206 -220 -265 -429 -206 -730 15 -71 38 -211 52 -310 31 -217 51 -266 135 -332 30 -24 64 -52 76 -61 11 -10 32 -49 47 -87 301 -789 390 -1002 610 -1455 24 -49 88 -137 136 -187 95 -100 216 -67 321 87 58 86 100 159 100 176 0 8 26 67 59 132 112 223 304 698 486 1200 l49 134 66 53 c89 71 136 127 149 179 6 23 22 121 36 217 14 96 37 215 50 264 13 50 27 113 31 141 7 56 -8 169 -33 249 -42 132 -147 293 -254 387 -61 55 -79 89 -79 157 0 27 10 45 46 83 25 27 60 79 77 116 29 62 32 75 32 167 0 92 -3 105 -32 160 -61 119 -126 160 -253 160 -75 0 -90 -3 -133 -28 -43 -25 -127 -121 -140 -159 -3 -10 -7 -10 -20 1 -11 8 -17 28 -17 55 0 142 -47 253 -152 358 -66 67 -191 148 -227 148 -6 0 3 -20 21 -44z m176 -131 c27 -25 58 -70 85 -124 40 -81 42 -88 42 -180 0 -87 -3 -102 -31 -162 -21 -44 -45 -76 -75 -99 -38 -31 -51 -35 -116 -39 -50 -2 -90 2 -126 14 -59 19 -173 88 -231 140 l-39 35 46 68 c54 78 105 123 202 176 121 66 155 110 155 197 l0 52 22 -19 c12 -10 42 -37 66 -59z m504 -236 c-20 -6 -30 -14 -26 -21 4 -7 3 -8 -5 -4 -6 4 -9 12 -5 17 3 6 -6 8 -23 4 -23 -4 -24 -4 -8 4 11 5 38 10 60 9 l40 0 -33 -9z m-106 -18 c-3 -4 9 -6 27 -4 30 4 29 2 -19 -27 -36 -21 -62 -47 -84 -84 -21 -34 -38 -52 -47 -49 -20 8 -16 23 16 72 17 25 27 49 24 54 -3 6 -1 7 5 3 17 -10 62 15 62 36 0 11 5 16 10 13 6 -4 8 -10 6 -14z m175 -7 c11 -14 10 -18 -6 -30 -26 -19 -95 -19 -95 1 0 8 4 15 9 15 5 0 17 3 27 7 12 4 15 3 10 -5 -5 -8 0 -12 12 -12 11 0 22 6 25 14 4 11 -3 16 -26 19 l-32 4 31 1 c18 1 37 -5 45 -14z m-114 -36 c-3 -8 -6 -5 -6 6 -1 11 2 17 5 13 3 -3 4 -12 1 -19z m-27 2 c0 -5 -5 -10 -11 -10 -5 0 -7 5 -4 10 3 6 8 10 11 10 2 0 4 -4 4 -10z m-33 -37 c4 3 14 -1 21 -9 11 -12 11 -15 -1 -20 -9 -3 -12 -15 -9 -36 4 -23 1 -29 -8 -23 -7 4 -16 2 -21 -6 -14 -23 -10 -32 9 -18 15 13 16 12 3 -4 -10 -13 -17 -14 -27 -6 -7 6 -11 16 -8 24 3 7 0 16 -6 20 -8 5 -5 11 7 20 10 7 15 17 11 21 -10 9 -38 -15 -48 -41 -6 -12 -9 -14 -9 -5 0 19 28 54 52 63 10 4 15 11 12 17 -4 6 -11 7 -17 4 -7 -4 -8 -2 -4 5 6 9 11 9 21 1 8 -7 18 -10 22 -7z m67 2 c-4 -9 2 -18 17 -24 22 -9 22 -10 4 -12 -11 -1 -27 0 -35 1 -12 1 -12 -1 -3 -10 9 -9 19 -10 43 -2 17 6 28 7 25 3 -2 -5 2 -14 9 -20 10 -8 16 -9 21 -1 3 5 2 10 -3 10 -17 0 -8 26 10 27 11 1 18 -5 18 -15 -1 -21 -25 -54 -33 -45 -4 3 -7 -19 -7 -50 0 -31 5 -57 10 -57 6 0 10 -17 10 -37 0 -29 -3 -35 -11 -23 -8 11 -9 4 -7 -27 2 -24 1 -43 -2 -43 -5 1 -46 55 -90 120 -14 20 -30 35 -36 33 -6 -2 -16 3 -23 10 -9 11 -2 23 33 55 26 24 41 44 34 48 -5 4 -14 0 -19 -7 -6 -10 -9 -11 -9 -1 0 6 9 21 19 31 18 18 18 20 3 26 -15 6 -15 8 3 15 11 5 21 9 22 9 1 1 0 -6 -3 -14z m167 1 c5 3 9 -2 9 -11 0 -23 -24 -13 -27 11 -2 10 0 13 3 6 3 -6 10 -10 15 -6z m28 -23 c-2 -16 -8 -34 -13 -42 -7 -9 -5 -17 7 -26 24 -18 21 -37 -5 -33 -26 3 -27 25 -7 91 14 44 22 48 18 10z m-1149 -27 c-10 -31 -9 -39 10 -64 48 -65 151 -137 238 -168 162 -57 292 -14 383 127 39 61 44 56 65 -64 28 -158 -15 -323 -126 -487 -46 -68 -185 -202 -225 -217 -17 -6 -39 -14 -50 -18 l-20 -7 20 -9 c16 -7 14 -8 -9 -4 -33 7 -99 -12 -90 -26 4 -6 10 -6 18 1 16 13 128 11 120 -2 -4 -5 -15 -7 -26 -5 -12 4 -18 1 -15 -6 2 -7 -2 -27 -10 -44 -7 -18 -10 -33 -7 -33 4 0 1 -7 -6 -15 -7 -9 -10 -18 -7 -21 9 -9 35 49 29 66 -5 16 -4 15 18 -14 10 -13 10 -17 3 -12 -8 4 -13 1 -13 -9 0 -9 5 -13 10 -10 6 4 10 -8 10 -29 0 -27 -4 -34 -14 -30 -11 4 -13 0 -9 -17 4 -15 3 -20 -5 -15 -16 10 -15 31 3 46 8 7 15 17 15 23 0 7 -4 7 -12 -1 -7 -7 -20 -12 -31 -12 -14 0 -17 -5 -12 -20 4 -12 2 -20 -5 -20 -8 0 -10 -10 -8 -25 3 -13 1 -22 -3 -19 -5 3 -9 0 -9 -5 0 -17 -27 -13 -34 4 -3 8 -11 15 -18 15 -9 0 -8 -3 2 -10 17 -11 9 -13 -15 -4 -11 5 -13 9 -5 14 8 5 0 19 -23 44 -24 25 -38 33 -43 25 -5 -8 -3 -9 6 -4 9 5 11 4 6 -4 -6 -9 -11 -9 -22 0 -17 14 -19 46 -3 51 9 3 9 10 0 26 -10 18 -9 22 4 22 10 0 13 -5 9 -12 -4 -7 -3 -8 4 -4 7 4 12 15 12 24 0 15 2 15 10 2 6 -10 10 -11 10 -3 0 7 3 12 8 11 15 -4 52 14 47 23 -4 5 -11 9 -16 9 -6 0 -8 -4 -4 -9 3 -6 -3 -9 -12 -9 -28 2 -89 -21 -105 -40 -9 -9 -18 -30 -22 -47 -5 -22 -4 -26 4 -15 8 12 10 11 10 -7 0 -12 4 -24 9 -27 5 -4 5 10 0 32 -11 49 -11 60 2 42 9 -13 10 -12 5 3 -3 9 -1 17 4 17 5 0 7 -24 4 -52 -5 -64 -21 -132 -24 -103 -5 52 -7 65 -13 72 -4 3 -5 -15 -2 -42 3 -27 10 -52 16 -55 6 -4 10 -10 9 -14 -4 -25 74 -75 120 -77 14 0 19 -3 13 -6 -7 -2 -15 -3 -17 -1 -3 2 -12 -6 -21 -17 l-15 -20 6 20 c6 16 5 18 -7 8 -16 -16 -29 -17 -29 -2 0 5 5 7 10 4 6 -3 10 -1 10 4 0 13 -2 13 -37 1 -26 -9 -27 -9 -9 5 11 8 15 15 8 15 -6 0 -25 14 -42 30 -17 17 -28 30 -25 30 3 0 0 10 -7 23 -12 22 -14 28 -16 60 -1 12 -6 15 -14 11 -9 -6 -9 -3 1 9 7 9 10 24 7 34 -4 9 -2 19 3 22 6 4 6 12 1 21 -18 30 -34 -7 -33 -78 1 -112 42 -180 138 -229 132 -68 288 3 363 166 36 76 38 205 5 267 l-22 41 60 59 c161 158 229 310 229 511 0 78 -5 115 -20 155 -11 28 -18 54 -15 56 11 11 141 -87 197 -147 118 -129 198 -310 221 -501 11 -91 12 -93 17 -45 l6 50 67 -68 c194 -197 261 -512 153 -725 -112 -221 -408 -382 -803 -437 -128 -19 -441 -21 -568 -6 -433 54 -768 253 -856 509 -62 179 -21 377 121 587 56 83 88 115 94 94 28 -101 42 -134 78 -186 38 -53 108 -125 108 -109 0 2 -16 22 -36 43 -232 246 -73 754 303 966 60 34 204 90 211 82 2 -2 -1 -20 -8 -39z m1037 -103 c-3 -10 -5 -2 -5 17 0 19 2 27 5 18 2 -10 2 -26 0 -35z m-1499 -31 c-9 -10 -8 -16 3 -23 10 -7 8 -8 -11 -7 -14 2 -25 -2 -26 -9 -1 -7 -2 -19 -3 -25 -1 -9 -4 -9 -11 2 -7 12 -12 11 -30 -5 -20 -18 -21 -18 -35 1 -19 26 -19 36 3 30 9 -3 31 3 47 14 25 17 27 20 10 20 -17 0 -17 2 -5 10 8 5 27 9 42 8 22 -2 25 -5 16 -16z m-110 -3 c-2 -6 -8 -10 -13 -10 -6 0 -25 -9 -42 -21 -22 -13 -31 -15 -28 -6 3 7 22 21 43 30 45 21 45 21 40 7z m-55 -57 c21 11 40 1 33 -18 -4 -10 0 -14 12 -12 12 2 16 -3 14 -16 -3 -17 -2 -18 12 -7 9 7 14 16 12 20 -2 3 7 6 20 6 13 0 24 -3 24 -6 0 -7 -53 -54 -60 -52 -3 0 -14 -3 -25 -8 -11 -4 -14 -8 -6 -8 7 -1 11 -7 7 -16 -3 -8 -1 -15 4 -15 6 0 10 9 10 20 0 11 7 20 16 20 13 0 13 -4 -3 -30 -20 -35 -22 -35 -70 -15 l-36 15 21 23 c24 26 38 72 24 81 -6 4 -8 -2 -5 -14 3 -12 0 -20 -8 -20 -7 0 -10 3 -6 6 9 9 -21 36 -32 30 -5 -3 -11 1 -14 9 -5 11 -1 12 17 6 13 -5 29 -5 39 1z m1747 -41 c-5 -11 -10 -28 -10 -38 0 -23 -17 -50 -25 -41 -4 3 -3 27 0 52 6 36 11 46 26 46 16 0 18 -3 9 -19z m-1820 -11 c0 -5 -7 -7 -15 -4 -8 4 -15 8 -15 10 0 2 7 4 15 4 8 0 15 -4 15 -10z m1 -33 c24 5 29 2 29 -15 0 -11 3 -28 6 -37 5 -13 2 -16 -17 -13 -14 2 -26 12 -31 28 -6 20 -7 18 -5 -12 2 -21 -1 -38 -5 -38 -4 0 -8 18 -8 41 0 22 -4 38 -9 35 -5 -4 -6 4 -3 16 5 18 7 19 10 6 3 -13 10 -16 33 -11z m1831 -12 c-2 -15 0 -25 8 -25 13 0 4 -37 -14 -56 -9 -9 -11 0 -10 37 2 43 9 69 18 69 2 0 1 -11 -2 -25z m-753 -599 c-2 -2 -17 -6 -34 -9 l-30 -6 30 13 c26 12 47 13 34 2z m45 -35 c4 -5 -1 -8 -9 -7 -21 3 -31 16 -12 16 9 0 18 -4 21 -9z m-44 -21 c0 -24 -21 -70 -32 -70 -11 0 -10 18 4 57 13 37 28 44 28 13z m27 -22 c-3 -8 -6 -5 -6 6 -1 11 2 17 5 13 3 -3 4 -12 1 -19z m7 -44 c4 -10 1 -14 -6 -12 -15 5 -23 28 -10 28 5 0 13 -7 16 -16z m-26 -72 c3 -16 -1 -20 -12 -16 -19 7 -22 48 -3 42 6 -3 13 -14 15 -26z m-258 -38 c0 -8 -4 -12 -10 -9 -5 3 -10 13 -10 21 0 8 5 12 10 9 6 -3 10 -13 10 -21z m233 -7 c-3 -4 -11 -6 -18 -3 -9 3 -12 -5 -10 -31 3 -33 2 -35 -12 -21 -13 14 -13 21 -2 51 11 30 15 34 30 24 10 -6 15 -15 12 -20z m-265 1 c17 -17 15 -25 -9 -31 -20 -5 -20 -7 -5 -22 9 -9 14 -20 11 -25 -7 -11 51 -34 70 -27 8 4 21 0 29 -8 8 -9 26 -16 40 -17 19 -2 22 -5 14 -15 -6 -7 -18 -13 -27 -12 -14 0 -13 1 2 7 12 5 -4 13 -53 26 -42 11 -82 28 -98 43 -20 19 -22 23 -8 19 16 -5 17 -4 6 9 -7 8 -10 25 -6 40 7 28 16 31 34 13z m122 -68 c0 -5 -2 -10 -4 -10 -3 0 -8 5 -11 10 -3 6 -1 10 4 10 6 0 11 -4 11 -10z m-75 -10 c3 -5 2 -10 -4 -10 -5 0 -13 5 -16 10 -3 6 -2 10 4 10 5 0 13 -4 16 -10z m-104 -36 c13 -14 17 -23 9 -19 -13 5 -46 45 -37 45 2 0 14 -11 28 -26z m259 -18 c0 -2 -12 -11 -27 -20 l-28 -17 24 20 c23 21 31 25 31 17z m-110 -40 c0 -2 -9 -6 -20 -9 -11 -3 -18 -1 -14 4 5 9 34 13 34 5z m-980 -383 c21 -38 123 -125 202 -171 106 -64 326 -136 488 -161 233 -36 528 -33 740 9 58 11 111 20 117 20 17 0 -10 -68 -54 -137 -18 -29 -33 -55 -33 -58 0 -13 -63 -91 -78 -96 -54 -20 -215 -31 -393 -26 -217 5 -377 31 -548 86 -52 17 -98 31 -103 31 -18 0 -160 72 -215 109 -70 47 -97 75 -117 121 -14 35 -56 250 -56 290 0 32 27 23 50 -17z m288 -552 c124 -63 351 -118 585 -142 213 -21 586 17 757 78 30 11 75 27 100 35 25 9 61 23 81 32 l37 15 -13 -42 c-7 -23 -37 -105 -67 -182 -30 -77 -58 -148 -61 -157 -4 -11 -12 -15 -23 -11 -14 5 -14 3 -4 -13 10 -16 2 -45 -49 -179 -34 -87 -64 -162 -67 -167 -3 -5 -26 12 -52 36 -48 47 -62 49 -62 13 0 -16 3 -18 9 -9 6 10 19 3 51 -27 42 -39 43 -41 30 -73 -162 -409 -364 -769 -456 -813 -20 -9 -46 -14 -59 -11 -45 11 -119 92 -181 197 -97 166 -280 555 -375 797 -113 289 -229 592 -234 615 -9 33 2 34 53 8z"/> <path d="M3190 4333 c0 -10 5 -25 11 -33 8 -12 9 -12 7 5 -1 11 1 26 5 33 5 8 3 12 -7 12 -9 0 -16 -8 -16 -17z"/> <path d="M3170 4290 c0 -5 5 -10 10 -10 6 0 10 5 10 10 0 6 -4 10 -10 10 -5 0 -10 -4 -10 -10z"/> <path d="M3274 4255 c-17 -13 -17 -14 -1 -15 11 0 17 -8 17 -22 0 -21 0 -21 -21 -2 l-22 19 17 -33 c9 -18 21 -30 26 -27 6 3 7 -1 4 -9 -3 -8 -2 -22 3 -31 6 -10 10 10 11 60 2 41 -1 75 -6 75 -4 0 -17 -7 -28 -15z"/> <path d="M3341 4144 c0 -11 3 -14 6 -6 3 7 2 16 -1 19 -3 4 -6 -2 -5 -13z"/> <path d="M3415 3379 c-4 -6 -5 -12 -2 -15 2 -3 7 2 10 11 7 17 1 20 -8 4z"/> <path d="M2549 3325 c-1 -29 -1 -30 -9 -5 -7 22 -8 20 -9 -15 -1 -47 13 -79 23 -49 12 40 14 71 5 85 -6 10 -9 6 -10 -16z"/> <path d="M2479 3315 c-1 -3 -2 -9 -3 -14 0 -5 -5 -13 -9 -18 -5 -4 -7 -3 -5 4 3 10 -1 13 -18 13 -4 0 -1 -6 5 -14 16 -19 50 -9 48 15 -1 17 -15 27 -18 14z"/> <path d="M3363 3257 c-63 -120 -118 -193 -232 -308 -133 -132 -237 -208 -401 -290 -196 -99 -363 -144 -615 -168 l-90 -8 110 -2 c342 -4 635 98 891 312 146 122 274 286 344 443 40 87 34 102 -7 21z"/> <path d="M2405 3259 c-4 -6 -5 -12 -2 -15 2 -3 7 2 10 11 7 17 1 20 -8 4z"/> <path d="M2494 3256 c-3 -8 -1 -23 5 -33 8 -15 10 -12 8 14 -2 36 -5 40 -13 19z"/> <path d="M1978 2493 c6 -2 18 -2 25 0 6 3 1 5 -13 5 -14 0 -19 -2 -12 -5z"/> <path d="M1716 4064 c-4 -10 -1 -14 6 -12 15 5 23 28 10 28 -5 0 -13 -7 -16 -16z"/> <path d="M1620 4000 c0 -5 5 -10 10 -10 6 0 10 5 10 10 0 6 -4 10 -10 10 -5 0 -10 -4 -10 -10z"/> <path d="M3140 1762 c0 -4 15 -16 33 -26 l32 -19 -24 26 c-24 27 -41 34 -41 19z"/> <path d="M2830 1044 c0 -14 82 -95 89 -88 3 2 -16 26 -42 52 -26 26 -47 42 -47 36z"/> <path d="M2598 353 c7 -3 16 -2 19 1 4 3 -2 6 -13 5 -11 0 -14 -3 -6 -6z"/>
                                        </g>
                                            <defs>
                                                <filter id="filter0_d_9_211" x="0.200928" y="0.257416" width="23.5346" height="23.9818" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                                    <feOffset />
                                                    <feGaussianBlur stdDeviation="2" />
                                                    <feComposite in2="hardAlpha" operator="out" />
                                                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" />
                                                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_9_211" />
                                                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_9_211" result="shape" />
                                                </filter>
                                            </defs>
                                        </svg>
                                        <span className="font-ubuntu text-xl  capitalize font-medium" id="countdown"></span>
                                    </div>
                                    <div className="">
                                        <p className="font-ubuntu text-xs  capitalize font-medium ml-3" id="time-left"></p>
                                    </div>
                                </div>
                                <div className="bg-[#EDFD5D26] w-full rounded-lg h-full absolute top-0 left-0 z-0"></div>
                                {/* <div style={{ width: `${percentage}%` }} className={`bg-gradient-to-r from-[#EDFD5D] to-[#45FFAA] rounded-lg h-full absolute top-0 left-0 z-10`}></div> */}
                                <div style={{ width: `${percentage}%` }} className={`bg-[#FFFFFF1A] rounded-lg h-full absolute top-0 left-0 z-10`}></div>
                            </div>
                        )
                }
            </div>


        </div>
    );
};

export default Home;
