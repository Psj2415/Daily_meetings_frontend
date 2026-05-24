import { IoMdRefresh } from "react-icons/io";
import { LuCopy } from "react-icons/lu";
import { useEffect, useState } from "react";
import { IoCopy } from "react-icons/io5";
import { toast } from "react-toastify";
import Image from "@/assets/image.png";
import { Link } from "react-router-dom"; //Page navigation without refresh.

const FRONTEND_URL =import.meta.env.VITE_FRONTEND_URL;

const Hero =() => {
    const[chatId, setChatId]= useState("");  //STORE MEETING CODE
    const[copied, setCopied]= useState(false); //TRACK LINK COPIED OR NOT
    
    const generateCode = () => {
            const chars ="abcdefghijklmnopqrstuvwxyz";

            const part = () => {
                let str = "";

                for(let i=0; i<3;i++){
                    str+= chars[Math.floor(Math.random() * chars.length)];
                }

                return str;
            };

            setChatId(`${part()}-${part()}-${part()}`)
    };

    const copyText= () => {
        //window.navigator.clipboard.writeText(`${FRONTEND_URL}/call/${chatId}`); i changed it for mob
        window.navigator.clipboard.writeText(`${window.location.origin}/call/${chatId}`);
        setCopied(true);
        toast.success("Code copied to clipboard !");
    };

    const refreshCode =() => {
        generateCode();
        setCopied(false);
    };

    useEffect(() => {
        generateCode();
    } , []);

    return(
        <div id="home" className="px-5 md:px-10 mt-28">
            <section className="my-border pt-10 pb-32 flex flex-col items-center gap-10">
                <div className="font-black text-center space-y-2 md:space-y-3 text-4xl ms:text-5xl lg:text-6xl bg-linear-30 from-blue-800 to-pink-600 bg-clip-text text-transparent">
                    <h2>Meeting with</h2>
                    <h2>One-on-One Video Call</h2>
                </div>

                <p className="text-lg lg:text-xl max-w-72 md:max-w-lg lg:max-w-xl mx-auto text-center">Experience seamless one-on-one video calls with crystal clear audio and video quality</p>
            
                <div className="max-w-lg lg:max-w-xl flex max-lg:flex-col items-center gap-5">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center justify-between border-2 border-gray-900 rounded-md bg-gray-800 text-gray-400 px-6 py-3 text-xl w-56">
                            <input type="text" readOnly value={chatId} className="w-36 outline-none" />

                                {
                                    copied ?  (<IoCopy size={24} className="cursor-pointer"   />) :
                                    (<LuCopy size={24} className="cursor-pointer"  onClick={copyText} />)

                                }
                            

                        </div>
                        <IoMdRefresh
                            size={24}
                            className="cursor-pointer"
                            onClick={refreshCode}
                        />
                    </div>

                    <Link to={`/call/${chatId}`}>
                        <button className="px-20 md:px-10 py-4 rounded-full bg-linear-30 from-blue-800 to-pink-600 text-xl mx-auto cursor-pointer hover:scale-105 transition-all ease-in-out duration-300">Make a Call</button>
                    </Link>
                
                </div>
            
            </section>

                <div className="relative z-40 -top-28 flex justify-center p-5 md:p-10">
                    <div className="p-1 md:p-10 rounded-2x1 bg-gray-800/50 backdrop-blur-md border border-white/30 shadow-md shadow-gray-700 cursor-pointer">
                        <img src={Image} alt="Hero Image" className="w-full md:w-160 lg:w-200 rounded-xl" />
                    </div>
                </div>
        </div>
    );
};

export default Hero;