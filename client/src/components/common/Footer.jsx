import React from 'react';
import { FaFacebookF, FaYoutube, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-[#121212] text-gray-300 pt-10 pb-6 px-4 md:px-16 text-sm">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-700 pb-6">
                <div>
                    <h3 className="text-white text-base font-semibold mb-3">PhimHay</h3>
                    <p className="mb-2">Nền tảng xem phim trực tuyến chất lượng cao, đa dạng thể loại, cập nhật liên tục.</p>
                    <div className="flex space-x-4 mt-4">
                        <a href="#" className="hover:text-white"><FaFacebookF /></a>
                        <a href="#" className="hover:text-white"><FaYoutube /></a>
                        <a href="#" className="hover:text-white"><FaInstagram /></a>
                    </div>
                </div>

                <div>
                    <h3 className="text-white text-base font-semibold mb-3">Thông tin khác</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-white">Tin tức & sự kiện</a></li>
                        <li><a href="#" className="hover:text-white">Giới thiệu nền tảng</a></li>
                        <li><a href="#" className="hover:text-white">Hướng dẫn sử dụng</a></li>
                        <li><a href="#" className="hover:text-white">Tuyển dụng</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white text-base font-semibold mb-3">Hỗ trợ</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-white">Trung tâm trợ giúp</a></li>
                        <li><a href="#" className="hover:text-white">Câu hỏi thường gặp</a></li>
                        <li><a href="#" className="hover:text-white">Liên hệ</a></li>
                        <li><a href="#" className="hover:text-white">Góp ý</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white text-base font-semibold mb-3">Pháp lý</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-white">Điều khoản sử dụng</a></li>
                        <li><a href="#" className="hover:text-white">Chính sách bảo mật</a></li>
                        <li><a href="#" className="hover:text-white">Bản quyền</a></li>
                    </ul>
                </div>
            </div>

            <div className="text-center mt-6 text-gray-500 text-xs">
                <p>&copy; {new Date().getFullYear()} PhimHay. Một sản phẩm của Team Hieprocode.</p>
            </div>
        </footer>
    );
};

export default Footer;
