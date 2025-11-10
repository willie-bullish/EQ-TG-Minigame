import { TonConnectButton, useTonConnectUI } from "@tonconnect/ui-react";
import { useEffect, useState } from "react";
import { BiHide } from "react-icons/bi";
import { FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";
import WalletCoinCard from "../components/ui/WalletCoinCard";
import VSWAP from "../assets/image/VSWAPLOGO.webp";

interface WalletAddress {
    address: string;
    is_scam: boolean;
    is_wallet: boolean;
}

interface Jetton {
    address: string;
    name: string;
    symbol: string;
    decimals: number;
    image: string;
    verification: string;
    custom_payload_api_uri?: string; // Optional as it's not always present
}

export interface Balance {
    balance: string;
    wallet_address: WalletAddress;
    jetton: Jetton;
    extensions?: string[]; // Optional since it's only present in some cases
}

interface BalancesResponse {
    balances: Balance[];
}

const Wallet = () => {
    const [tonConnectUI] = useTonConnectUI();
    const [AvilableCoin, setAvilableCoin] = useState<BalancesResponse | null>(null);
    const [ValueInUSD, setValueInUSD] = useState(0);
    const [ValueInTON, setValueInTON] = useState(0);
    const [HideBalance, setHideBalance] = useState(false);
    useEffect(() => {
        fetch(`https://tonapi.io/v2/accounts/${tonConnectUI.account?.address}/jettons?supported_extensions=custom_payload`)
            .then(res => res.json())
            .then(data => {
                setAvilableCoin(data);
            });
    }, []);

    useEffect(() => {
        fetch(`https://api.coingecko.com/api/v3/coins/the-open-network/market_chart?days=0&interval=daily&vs_currency=USD&precision=4`)
            .then(res => res.json())
            .then(data => {
                setValueInTON(ValueInUSD / Number(data.prices[0][1]));
            });
    }, [ValueInUSD]);



    return (
        <div className="">
            {
                tonConnectUI.connected ?
                    <div className={`min-h-screen relative p-5`}>

                        <div className="flex justify-between items-center">
                            <p className="font-medium text-white text-xl capitalize">My Assets</p>
                            <TonConnectButton>
                            </TonConnectButton>
                        </div>

                        <div className="border-green-500 border rounded-xl p-5 bg-white bg-opacity-10 backdrop-blur-lg mt-5 border-b-[0.5px] flex flex-col gap-3">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2 justify-center">
                                    <p className="text-white">Total assets</p>
                                    {
                                        HideBalance ?
                                            <FaEye className="text-white text-xl" onClick={() => setHideBalance(false)} /> :
                                            <BiHide className="text-white text-xl" onClick={() => setHideBalance(true)} />
                                    }
                                </div>
                            </div>
                            {
                                HideBalance ? <>
                                    <p className="text-2xl text-white">**** <span className="ml-1 font-normal text-xl">USDT</span></p>
                                    <p className="text-sm text-white">≈ **** TON</p>
                                </> :
                                    <>
                                        <p className="text-2xl text-white">{Number(ValueInUSD).toFixed(2)} <span className="ml-1 font-normal text-xl">USDT</span></p>
                                        <p className="text-sm text-white">≈ {Number(ValueInTON).toFixed(4)} TON</p>
                                    </>
                            }

                        </div>

                        <div className="carousel  w-full mt-4 hidden">
                            <Link to={'/wallet/withdraw'} className="carousel-item w-1/3 mr-4 bg-white border-[#FFD600] border-b-0 border bg-opacity-10 rounded-xl p-3 flex justify-center items-center flex-col">
                                <svg xmlns="http://www.w3.org/2000/svg" width="23" height="24" viewBox="0 0 23 24" fill="none">
                                    <path d="M0.944946 15.4735V22.3497C0.944946 22.7295 1.25281 23.0373 1.63257 23.0373H20.886C21.2658 23.0373 21.5736 22.7295 21.5736 22.3497V15.4735" stroke="white" strokeWidth="1.37525" />
                                    <path d="M11.2592 16.8487V2.06482M11.2592 2.06482L5.41443 8.94105M11.2592 2.06482L17.104 8.94105" stroke="url(#paint0_linear_58_280)" strokeWidth="2" />
                                    <defs>
                                        <linearGradient id="paint0_linear_58_280" x1="11.2592" y1="2.06482" x2="11.2592" y2="16.8487" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#FFD600" />
                                            <stop offset="1" stopColor="white" />
                                        </linearGradient>
                                    </defs>
                                </svg>

                                <p className="capitalize  text-white mt-1">withdraw</p>
                            </Link>
                            <Link to={'/wallet/swaps'} className="carousel-item w-1/3 mr-4 bg-white border-[#FFD600] border-b-0 border bg-opacity-10 rounded-xl p-3 flex justify-center items-center flex-col">
                                <svg xmlns="http://www.w3.org/2000/svg" width="27" height="21" viewBox="0 0 27 21" fill="none">
                                    <path d="M6.07113 9.15127L0.279053 14.7505L6.07113 20.3497V16.1503H16.2472V13.3507H6.07113V9.15127ZM26.4087 6.35166L20.6166 0.752449V4.95186H10.4406V7.75147H20.6166V11.9509L26.4087 6.35166Z" fill="url(#paint0_linear_58_284)" />
                                    <defs>
                                        <linearGradient id="paint0_linear_58_284" x1="13.3439" y1="0.752449" x2="13.3439" y2="20.3497" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#FFD600" />
                                            <stop offset="1" stopColor="white" />
                                        </linearGradient>
                                    </defs>
                                </svg>

                                <p className="capitalize  text-white mt-1">Swap</p>
                            </Link>

                            <Link to={'/wallet/staking'} className="carousel-item w-1/3 mr-4 bg-white border-[#FFD600] border-b-0 border bg-opacity-10 rounded-xl p-3 flex justify-center items-center flex-col">
                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" viewBox="0 0 22 23" fill="none">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M2.39469 4.01163C2.39469 3.91972 2.44984 3.70447 2.84559 3.39258C3.2323 3.08781 3.8416 2.77827 4.66603 2.50346C6.30651 1.95663 8.62384 1.60465 11.2203 1.60465C13.8167 1.60465 16.134 1.95663 17.7745 2.50346C18.5989 2.77827 19.2082 3.08781 19.595 3.39258C19.9907 3.70447 20.0459 3.91972 20.0459 4.01163C20.0459 4.10353 19.9907 4.31879 19.595 4.63068C19.2082 4.93544 18.5989 5.24498 17.7745 5.51979C16.134 6.06662 13.8167 6.4186 11.2203 6.4186C8.62384 6.4186 6.30651 6.06662 4.66603 5.51979C3.8416 5.24498 3.2323 4.93544 2.84559 4.63068C2.44984 4.31879 2.39469 4.10353 2.39469 4.01163ZM11.2203 0C8.49936 0 6.00274 0.36644 4.1586 0.981154C3.24072 1.28711 2.44004 1.66912 1.85235 2.13226C1.27371 2.58829 0.790039 3.21731 0.790039 4.01163L0.790039 11.4993L0.790039 11.5L0.790039 11.5011L0.79004 18.9873L0.790039 18.9884C0.790039 19.7827 1.27371 20.4117 1.85235 20.8677C2.44004 21.3309 3.24072 21.7129 4.1586 22.0188C6.00274 22.6336 8.49936 23 11.2203 23C13.9412 23 16.4378 22.6336 18.2819 22.0188C19.1998 21.7129 20.0005 21.3309 20.5882 20.8677C21.1594 20.4176 21.6381 19.7988 21.6503 19.0189C21.6506 19.0088 21.6508 18.9986 21.6508 18.9884V4.01163C21.6508 4.0014 21.6506 3.99122 21.6503 3.98109C21.6381 3.20117 21.1594 2.58243 20.5882 2.13226C20.0005 1.66912 19.1998 1.28711 18.2819 0.981154C16.4378 0.36644 13.9412 0 11.2203 0ZM20.0462 6.26127C19.5427 6.56222 18.9427 6.82186 18.2819 7.0421C16.4378 7.65681 13.9412 8.02325 11.2203 8.02325C8.49936 8.02325 6.00274 7.65681 4.1586 7.0421C3.49802 6.82191 2.89815 6.56233 2.39469 6.26147L2.39469 11.5L2.39469 11.5004C2.39484 11.5925 2.45037 11.8076 2.84559 12.119C3.2323 12.4238 3.8416 12.7334 4.66603 13.0082C6.30651 13.555 8.62384 13.907 11.2203 13.907C13.8167 13.907 16.134 13.555 17.7745 13.0082C18.5989 12.7334 19.2082 12.4238 19.595 12.119C19.9907 11.8072 20.0459 11.5919 20.0459 11.5C20.0459 11.4922 20.046 11.4845 20.0462 11.4767V6.26127ZM20.0462 13.7496C19.5427 14.0506 18.9427 14.3102 18.2819 14.5305C16.4378 15.1452 13.9412 15.5116 11.2203 15.5116C8.49936 15.5116 6.00274 15.1452 4.1586 14.5305C3.49802 14.3103 2.89815 14.0507 2.39469 13.7498L2.39469 18.9884C2.39469 19.0803 2.44984 19.2955 2.84559 19.6074C3.2323 19.9122 3.8416 20.2217 4.66603 20.4965C6.30651 21.0434 8.62384 21.3954 11.2203 21.3954C13.8167 21.3954 16.134 21.0434 17.7745 20.4965C18.5989 20.2217 19.2082 19.9122 19.595 19.6074C19.9907 19.2955 20.0459 19.0803 20.0459 18.9884C20.0459 18.9806 20.046 18.9728 20.0462 18.9651V13.7496Z" fill="url(#paint0_linear_89_1025)" />
                                    <defs>
                                        <linearGradient id="paint0_linear_89_1025" x1="11.2204" y1="0" x2="11.2204" y2="23" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#FFD600" />
                                            <stop offset="1" stopColor="white" />
                                        </linearGradient>
                                    </defs>
                                </svg>

                                <p className="capitalize  text-white mt-1">Staking</p>
                            </Link>

                            <div className="carousel-item w-1/3 mr-4 bg-white border-[#FFD600] border-b-0 border bg-opacity-10 rounded-xl p-3 flex justify-center items-center flex-col">
                                <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 23 23" fill="none">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M11.9469 22.7564H2.77871C2.22861 22.7564 1.86188 22.3896 1.86188 21.8395V11.7544C1.31179 11.7544 0.945068 11.3877 0.945068 10.8376V7.17026C0.945068 6.62016 1.3118 6.25343 1.8619 6.25343H6.02385C5.70956 5.71319 5.52924 5.08652 5.52924 4.41977C5.52924 2.40274 7.17953 0.752449 9.19656 0.752449C10.2889 0.752449 11.2736 1.23644 11.947 2.00055C12.6203 1.23644 13.6051 0.752449 14.6974 0.752449C16.7144 0.752449 18.3647 2.40274 18.3647 4.41977C18.3647 5.08652 18.1844 5.71319 17.8701 6.25343H22.0322C22.5823 6.25343 22.949 6.62016 22.949 7.17026V10.8376C22.949 11.3877 22.5823 11.7544 22.0322 11.7544H22.0321V21.8395C22.0321 22.3896 21.6654 22.7564 21.1153 22.7564H11.9469ZM11.0301 4.41977C11.0301 4.41777 11.0301 4.41578 11.0301 4.41379L11.0301 4.40203C11.0205 3.4016 10.1992 2.58611 9.19656 2.58611C8.18804 2.58611 7.3629 3.41126 7.3629 4.41977C7.3629 5.42828 8.18804 6.25343 9.19656 6.25343L9.19809 6.25343H11.0301V4.41977ZM12.8638 8.08709V9.00392V9.92075H21.1153H21.1153V8.08709H12.8638ZM11.0301 9.00392V8.08709L9.19656 8.08709L2.77873 8.08709V9.92075H11.0301V9.00392ZM12.8638 6.25343V4.43751C12.8638 4.43162 12.8639 4.4257 12.8639 4.41977L12.8638 4.40203C12.8734 3.4016 13.6948 2.58611 14.6974 2.58611C15.7059 2.58611 16.5311 3.41126 16.5311 4.41977C16.5311 5.42828 15.7059 6.25343 14.6974 6.25343L14.6959 6.25343H12.8638ZM11.0301 11.7544H3.69554V20.9227H11.0301V11.7544ZM12.8638 20.9227V11.7544H20.1985V20.9227H12.8638Z" fill="url(#paint0_linear_89_1037)" />
                                    <defs>
                                        <linearGradient id="paint0_linear_89_1037" x1="11.947" y1="0.752449" x2="11.947" y2="22.7564" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#FFD600" />
                                            <stop offset="1" stopColor="white" />
                                        </linearGradient>
                                    </defs>
                                </svg>

                                <p className="capitalize  text-white mt-1">Airdop</p>
                            </div>
                        </div>

                        <div className="mt-5">
                            <p className="text-xl font-medium text-white">Balances</p>

                            <div className="flex flex-col gap-3 mt-3">

                                {
                                    AvilableCoin?.balances?.map((item: Balance, index: number) => <WalletCoinCard HideBalance={HideBalance} value={ValueInUSD} setValue={setValueInUSD} item={item} key={index} />)
                                }
                            </div>
                        </div>
                    </div> :
                    <div className="min-h-screen relative p-3 z-10">
                        <div className="flex justify-center items-center flex-col">
                            <img src={VSWAP} className="size-40 text-white" />
                            <p className="text-white font-bold text-3xl" >TGE IS NEAR !!!</p>
                            <p className="text-white font-tektur text-5xl" >  </p>
                            <p className="text-white font-bold text-2xl" >Connect your wallet now</p>
                            <p className="text-white font-bold text-3xl" >for $VSWAP airdrop</p>
                            <p className="text-white font-tektur text-7xl" >💰</p>
                            <button
                                className="px-5 py-2 cursor-pointer font-poppins text-sm font-medium text-center bg-[#EDFD5D] text-black rounded-full border-[#45FFAA] border mt-5"
                                onClick={async () => await tonConnectUI.openModal()}>
                                Connect Wallet
                            </button>
                        </div>
                    </div>
            }
        </div>
    );
};

export default Wallet;
