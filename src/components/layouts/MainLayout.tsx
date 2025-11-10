
import { Outlet } from "react-router-dom";
import BottomNavigation from "../shared/BottomNavigation";
import WebApp from "@twa-dev/sdk";

const MainLayout = () => {
    WebApp.setHeaderColor("#061509")
    return (
        <div className="bg-[#061509] min-h-screen relative">
            <div className=" relative mb-16">
                <Outlet />
            </div>
            
            <div className="bg-gradient-to-r from-[#EDFD5D] to-[#45FFAA] blur-[100px] size-40 rounded-full top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] z-0 absolute"></div>
            <BottomNavigation />
        </div>
    );
};

export default MainLayout;