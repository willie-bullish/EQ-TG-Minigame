import { useEffect, useState } from "react";
import { Balance } from "../../app/Wallet";

const WalletCoinCard = ({ item, setValue, value, HideBalance }: { HideBalance: boolean, item: Balance, setValue: React.Dispatch<React.SetStateAction<number>>, value: number }) => {
    const [Amount, setAmount] = useState(0);
    function calculateQuantity(balance: number, decimals: number) {
        return balance / Math.pow(10, decimals);
    }

    function TokenQuantity(balance: string) {
        const dogsBalance = parseInt(balance);
        const dogsDecimals = item?.jetton?.decimals as number;
        const Quantity = calculateQuantity(dogsBalance, dogsDecimals);
        return Quantity;
    }

    useEffect(() => {
        fetch(`https://tonapi.io/v2/rates?tokens=${item?.jetton?.address}&currencies=USD`)
            .then(res => res.json())
            .then(data => {
                const usdPrice = data.rates[item?.jetton?.address].prices.USD;
                // const address = item?.jetton?.address;
                setAmount(Number(TokenQuantity(item?.balance as string)) * Number(usdPrice));
                setValue((value + Number(TokenQuantity(item?.balance as string)) * Number(usdPrice)));

            })
    }, []);

    return (
        <div>
            <div className="bg-white bg-opacity-10 flex justify-between items-center p-3 px-4 rounded-2xl">
                <div className="flex items-center gap-2">
                    <img src={item?.jetton?.image} className="size-9 skeleton rounded-full bg-white"></img>
                    <div className="">
                        <p className="uppercase text-sm text-white">{item?.jetton?.symbol}</p>
                        <p className="capitalize text-sm text-white text-opacity-60">{item?.jetton?.name}</p>
                    </div>
                </div>

                <div className="flex items-end gap-2 flex-col">
                    {
                        HideBalance ? <>
                            <p className="uppercase text-sm text-white">****</p>
                            <p className="capitalize text-xs text-white text-opacity-60">**** </p>
                        </> :
                            <>
                                <p className="uppercase text-sm text-white">{Number(TokenQuantity(item?.balance as string)).toFixed(2)}</p>
                                <p className="capitalize text-xs text-white text-opacity-60">${Number(Amount).toFixed(2)}</p>
                            </>
                    }

                </div>
            </div>
        </div>
    );
};

export default WalletCoinCard;