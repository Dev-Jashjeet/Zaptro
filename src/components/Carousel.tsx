import { useContext, useEffect } from "react";
import { DataContext } from "../context/DataProvider";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import Slider from "react-slick";
import SliderImport from "react-slick";
import type { dataArray } from "../types/apiResponseType";
import Category from "./Category";
import CarouselSkeleton from "../skeleton/CarouselSkeleton";
import { useNavigate } from "react-router-dom";
const Slider = (SliderImport as any).default ?? SliderImport;

function Carousel() {
    const navigate = useNavigate();
    const context = useContext(DataContext);
    if (!context) 
        throw new Error("DataContext must be used within its Provider");
    const {data, fetchAllProducts}: {data: dataArray[], fetchAllProducts: Function} = context;
    
    // Function to invoke all product data
    useEffect((): void => {
        fetchAllProducts();
    }, []);
    // ---

    var settings = {
        dots: false,
        autoplay: true,
        autoplaySpeed: 2000,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        pauseOnHover: false
    };

    return(
        <div>
            <Slider {...settings}>
                {
                   data.length>0? data?.slice(0,7)?.map((item: dataArray, index: number) => (
                        <div key={index} className="bg-linear-to-r from-[#0f0c29] via=[#302b63] to-[#24243e] -z-10">
                            <div className="flex gap-10 justify-center h-150 items-center my-20 px-4">
                                <div className="space-y-6">
                                    <h1 className="text-4xl font-bold uppercase line-clamp-3 md:w-125 text-white">{item.title}</h1>
                                    <p className="md:w-125 line-clamp-3 text-gray-400 pr-7">{item.description}</p>
                                    <button onClick={() => navigate(`/products/${item.id}`)} className="bg-linear-to-r from-red-500 to-purple-500 text-white px-3 py-2 rounded-md cursor-pointer mt-2">Shop Now</button>
                                </div>
                                <div>
                                    <img src={item.image} alt={item.title} className="rounded-full h-150 w-137.5 hover:scale-105 transition-all shadow-2xl shadow-red-400" />
                                </div>
                            </div>
                        </div>
                    )) : (
                        <CarouselSkeleton />
                    )
                }
            </Slider>
            <Category />
        </div>
    )
}

export default Carousel;
