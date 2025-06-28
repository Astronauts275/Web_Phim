import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaPlay } from "react-icons/fa";

const BannerSlider = ({ movies }) => {
  return (
    <div className="relative w-full h-[520px] overflow-hidden">
      <Swiper
        modules={[Navigation, Autoplay]}
        slidesPerView={1}
        navigation
        autoplay={{ delay: 4000 }}
        loop
        className="w-full h-full"
      >
        {movies.map((movie, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="w-full h-full bg-cover bg-center flex items-center px-10 text-white"
              style={{
                backgroundImage: `url(${movie.bannerUrl})`,
              }}
            >
              <div className="max-w-xl space-y-4">
                <h2 className="text-4xl font-bold leading-tight">
                  {movie.title}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {movie.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-green-600 px-2 py-1 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-sm">{movie.description}</p>
                <div className="flex items-center gap-4">
                  <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2">
                    <FaPlay /> Xem ngay
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSlider;
