import { useEffect, useRef } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const appID = Number(import.meta.env.VITE_ZEGOCLOUD_APP_ID);

const Backend_URL = import.meta.env.VITE_BACKEND_URL;  //RETURN PORT

const Call = () => {
  
    const containerRef = useRef(null);
    const zcRef = useRef(null); //USED FOR CLEANUP TO DESTROY

    //const roomId = useParams();
    const { roomId } = useParams();

    const navigate = useNavigate();

    useEffect( ()=> {

        const startCall = async() =>{
            if (!roomId || !containerRef.current )
                return;

            const res = await fetch(`${Backend_URL}/api/token?roomId=${roomId}`);
            const {token, userID}= await res.json();


            const kitToken = ZegoUIKitPrebuilt.generateKitTokenForProduction(
                appID,
                token,
                roomId,
                userID,
                userID,
            );
            const zc = ZegoUIKitPrebuilt.create(kitToken);
            zcRef.current = zc;

             zc.joinRoom(
            {
                container: containerRef.current,
                scenario:{
                    mode:ZegoUIKitPrebuilt.OneONoneCall,
                    //mode:ZegoUIKitPrebuilt.OneONoneCall.GroupCall,
                },
                onReturnToHomeScreenClicked:()=>navigate('/'),
            }
        );
        };

        startCall();

      /*  if(!roomId){
            toast.error("No Room ID !");
            return;
        }
        

      

        

        zc.joinRoom(
            {
                container: containerRef.current,
                scenario:{
                    mode:ZegoUIKitPrebuilt.OneONoneCall,
                },
            }
        ); */

        return () => {
            zcRef.current?.destroy();
            zcRef.current = null;
        };

    },[]);
    return (
    <div className="w-screen h-screen flex items-center justify-center">
       <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};

export default Call;
