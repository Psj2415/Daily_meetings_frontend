import { MdKeyboardVoice, MdScreenShare, MdCallEnd} from "react-icons/md";
import { FaVideo } from "react-icons/fa";
import { IoMdMore } from "react-icons/io";

const Features = () => {
  return (
    <div id="about" className="px-5 md:px-10 relative z-10 -mt-32 md:-mt-40 lg:-mt-60">

      <div className="my-border h-auto lg:h-150 grid grid-cols-1 lg:grid-cols-2">
        <section className="px-5 md:px-10 py-10 my-border flex flex-col gap-5 md:gap-7 items-center justify-center">
            <h2 className="font-bold text-2xl md:text-4xl max-w-md text-center"> Redefining Developer Experience</h2>

            <h3 className="max-w-sm md:max-w-md text-center">Crystal-Clear Video & Audio. high Quality Video and Audio Optimized for one-on-one conversation</h3>
        
            <div className="flex items-center gap-3 md:gap-5">
                <span className="icon">
                    <MdKeyboardVoice className="w-6 h-6" />
                </span>

                 <span className="icon">
                    <FaVideo className="w-6 h-6" />
                </span>

                 <span className="icon">
                    <MdScreenShare className="w-6 h-6" />
                </span>

                 <span className="icon">
                    <IoMdMore className="w-6 h-6" />
                </span>

                 <span className="icon">
                    <MdCallEnd className="w-6 h-6" />
                </span>
            </div>
        
        </section>

        <section className="p-5 md:p-10 my-border flex items-center justify-center">
            <video src="/video.mp4" autoPlay muted loop className="w-full rounded-md"></video>
        </section>
      </div>

    </div>
  )
}

export default Features
