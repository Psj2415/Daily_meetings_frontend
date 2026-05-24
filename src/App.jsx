import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import  Features from "@/components/Features";
//import Testmonial from "@/components/Testmonial";
import Footer from "@/components/Footer";
import Call from "@/components/Call";

const App=() => {
  return(
    <BrowserRouter>
        <div className="bg-slate-950 text-gray-300 min-h-screen" >
            <Routes>
              <Route path="/" element={
                <>
                    <Navbar />
                    <Hero />
                    <Features />
                       {/* <Testmonial /> */}
                    <Footer />
            
                </>
              }
              />
              <Route  path="/call/:roomId" element={<Call />} />
          
            </Routes>
        </div>
    </BrowserRouter>
  );
};

export default App;