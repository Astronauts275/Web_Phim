// BannerSlider.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { FaPlay } from "react-icons/fa";

import bn1 from "./../../assets/banners/bn1.jpg";
import bn2 from "./../../assets/banners/bn2.jpg";
import bn3 from "./../../assets/banners/bn3.jpg";
import bn4 from "./../../assets/banners/bn4.jpg";
import bn5 from "./../../assets/banners/bn5.jpg";
import bn6 from "./../../assets/banners/bn6.jpg";

const banners = [
  {
    title: "Thiếu Hoa Nhược Cẩm",
    description: "Câu chuyện tình yêu giữa Minh Đan và Giang Tự, hậu phủ và chiến thần Đại Hiền.",
    image: bn1,
    year: "2025",
    type: "Cổ Trang",
    quality: "T13",
    rate: 9.7,
    nation: "Trung Quốc đại lục",
  },
  {
    title: "One Piece: Red",
    description: "Luffy và Uta đối đầu định mệnh trong đại nhạc hội của thế kỷ...",
    image: bn2,
    year: "2023",
    type: "Anime",
    quality: "Full HD",
    rate: 9.4,
    nation: "Nhật Bản",
  },
  {
    title: "Jujutsu Kaisen",
    description: "Trận chiến giữa chú thuật sư và lời nguyền lên đến đỉnh điểm...",
    image: bn3,
    year: "2024",
    type: "Hành Động",
    quality: "HD",
    rate: 9.1,
    nation: "Nhật Bản",
  },
  {
    title: "Doraemon: Nobita và Mặt Trăng",
    description: "Nobita du hành tới thế giới mặt trăng với những người bạn mới.",
    image: bn4,
    year: "2019",
    type: "Hoạt Hình",
    quality: "HD",
    rate: 8.5,
    nation: "Nhật Bản",
  },
  {
    title: "Thanh Gươm Diệt Quỷ",
    description: "Tanjiro chiến đấu để cứu em gái mình khỏi lời nguyền quỷ dữ.",
    image: bn5,
    year: "2022",
    type: "Hành Động",
    quality: "Full HD",
    rate: 9.3,
    nation: "Nhật Bản",
  },
  {
    title: "The Lion King",
    description: "Hành trình trở thành vua của chú sư tử Simba trong vùng đất linh thiêng.",
    image: bn6,
    year: "2019",
    type: "Phiêu Lưu",
    quality: "Full HD",
    rate: 8.9,
    nation: "Mỹ",
  },
];

const BannerSlider = () => {
  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000 }}
        navigation
        pagination={{ clickable: true }}
        className="w-full h-[500px] md:h-[600px] lg:h-[700px]"
      >
        {banners.map((movie, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${movie.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10" />

              <div className="relative z-20 h-full flex flex-col justify-center px-6 md:px-24 max-w-4xl text-white">
                <div className="mb-6">
                  <h2 className="text-4xl md:text-5xl font-extrabold leading-snug mb-3 drop-shadow-lg">
                    {movie.title}
                  </h2>
                  <p className="text-base md:text-lg text-gray-100 max-w-xl drop-shadow">
                    {movie.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-sm text-white/90 mb-6 flex-wrap">
                  <span className="border border-white/40 px-2 py-1 rounded">⭐ {movie.rate}</span>
                  <span>{movie.year}</span>
                  <span>{movie.quality}</span>
                  <span>{movie.type}</span>
                  <span>{movie.nation}</span>
                </div>

                <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full font-semibold hover:bg-gray-200 transition w-fit">
                  <FaPlay className="text-green-600" />
                  Xem ngay
                </button>
              </div>
              {/* Hiệu ứng loang xuống body */}
              <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-[#111] z-10" />
              
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSlider;
