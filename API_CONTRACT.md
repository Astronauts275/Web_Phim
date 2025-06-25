# Tài liệu API - Dự án Web Xem Phim

**Base URL:** `http://localhost:8080/api`

---

## 🔐 Xác thực (Authentication)

### 1. Đăng ký người dùng mới

* **Mô tả:** Tạo một tài khoản người dùng mới trong hệ thống.
* **Method:** `POST`
* **URL:** `/auth/register`
* **Request Body (JSON):**
    ```json
    {
        "username": "hieprocode",
        "email": "hieu@example.com",
        "password": "yourstrongpassword"
    }
    ```
* **Response - Success (201 Created):**
    ```json
    {
        "message": "Tạo tài khoản thành công!",
        "data": {
            "_id": "60c72b2f9b1d8c001f8e4d1e",
            "username": "hieprocode",
            "email": "hieu@example.com",
            "role": "user",
            "avatar": ""
        }
    }
    ```
* **Response - Error (409 Conflict - Email/Username đã tồn tại):**
    ```json
    {
        "message": "Email hoặc username đã tồn tại."
    }
    ```

### 2. Đăng nhập

* **Mô tả:** Xác thực người dùng và trả về một JSON Web Token (JWT).
* **Method:** `POST`
* **URL:** `/auth/login`
* **Request Body (JSON):**
    ```json
    {
        "email": "hieu@example.com",
        "password": "yourstrongpassword"
    }
    ```
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Đăng nhập thành công!",
        "data": {
            "user": {
                "_id": "60c72b2f9b1d8c001f8e4d1e",
                "username": "hieprocode",
                "email": "hieu@example.com",
                "role": "user"
            },
            "accessToken": "ey..."
        }
    }
    ```
* **Response - Error (401 Unauthorized - Sai thông tin):**
    ```json
    {
        "message": "Email hoặc mật khẩu không chính xác."
    }
    ```

### 3. Đăng xuất

* **Mô tả:** Đăng xuất người dùng khỏi hệ thống.
* **Method:** `POST`
* **URL:** `/auth/logout`
* **Headers:** `Authorization: Bearer <token>`
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Đăng xuất thành công!"
    }
    ```

### 4. Làm mới token

* **Mô tả:** Làm mới access token khi token cũ hết hạn.
* **Method:** `POST`
* **URL:** `/auth/refresh`
* **Request Body (JSON):**
    ```json
    {
        "refreshToken": "refresh_token_here"
    }
    ```
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Làm mới token thành công!",
        "data": {
            "accessToken": "new_access_token_here"
        }
    }
    ```

---

## 🎬 Phim (Movies)

### 1. Lấy danh sách phim

* **Mô tả:** Lấy danh sách tất cả phim với phân trang và bộ lọc.
* **Method:** `GET`
* **URL:** `/movies`
* **Query Parameters:**
    * `page` (optional): Số trang (mặc định: 1)
    * `limit` (optional): Số phim mỗi trang (mặc định: 10)
    * `genre` (optional): Lọc theo thể loại
    * `search` (optional): Tìm kiếm theo tên phim
    * `year` (optional): Lọc theo năm phát hành
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Lấy danh sách phim thành công!",
        "data": {
            "movies": [
                {
                    "_id": "60c72b2f9b1d8c001f8e4d1f",
                    "title": "Avengers: Endgame",
                    "description": "Mô tả phim...",
                    "poster": "[https://example.com/poster.jpg](https://example.com/poster.jpg)",
                    "trailer": "[https://youtube.com/watch?v=](https://youtube.com/watch?v=)...",
                    "duration": 181,
                    "releaseYear": 2019,
                    "rating": 8.4,
                    "genres": ["Action", "Adventure", "Drama"],
                    "director": "Anthony Russo, Joe Russo",
                    "cast": ["Robert Downey Jr.", "Chris Evans"],
                    "country": "USA",
                    "language": "English",
                    "quality": "HD",
                    "episodes": []
                }
            ],
            "pagination": {
                "currentPage": 1,
                "totalPages": 10,
                "totalMovies": 100,
                "hasNext": true,
                "hasPrev": false
            }
        }
    }
    ```

### 2. Lấy thông tin chi tiết phim

* **Mô tả:** Lấy thông tin chi tiết của một phim theo ID.
* **Method:** `GET`
* **URL:** `/movies/:id`
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Lấy thông tin phim thành công!",
        "data": {
            "_id": "60c72b2f9b1d8c001f8e4d1f",
            "title": "Avengers: Endgame",
            "description": "Mô tả chi tiết phim...",
            "poster": "[https://example.com/poster.jpg](https://example.com/poster.jpg)",
            "trailer": "[https://youtube.com/watch?v=](https://youtube.com/watch?v=)...",
            "duration": 181,
            "releaseYear": 2019,
            "rating": 8.4,
            "genres": ["Action", "Adventure", "Drama"],
            "director": "Anthony Russo, Joe Russo",
            "cast": ["Robert Downey Jr.", "Chris Evans"],
            "country": "USA",
            "language": "English",
            "quality": "HD",
            "viewCount": 1250,
            "episodes": [],
            "createdAt": "2021-06-14T10:30:00.000Z",
            "updatedAt": "2021-06-14T10:30:00.000Z"
        }
    }
    ```

### 3. Tạo phim mới

* **Mô tả:** Tạo một phim mới (chỉ admin).
* **Method:** `POST`
* **URL:** `/movies`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Request Body (JSON):**
    ```json
    {
        "title": "Spider-Man: No Way Home",
        "description": "Mô tả phim...",
        "poster": "[https://example.com/poster.jpg](https://example.com/poster.jpg)",
        "trailer": "[https://youtube.com/watch?v=](https://youtube.com/watch?v=)...",
        "duration": 148,
        "releaseYear": 2021,
        "genres": ["Action", "Adventure", "Sci-Fi"],
        "director": "Jon Watts",
        "cast": ["Tom Holland", "Zendaya"],
        "country": "USA",
        "language": "English",
        "quality": "HD"
    }
    ```
* **Response - Success (201 Created):**
    ```json
    {
        "message": "Tạo phim thành công!",
        "data": {
            "_id": "60c72b2f9b1d8c001f8e4d20",
            "title": "Spider-Man: No Way Home"
        }
    }
    ```

### 4. Cập nhật thông tin phim

* **Mô tả:** Cập nhật thông tin phim (chỉ admin).
* **Method:** `PUT`
* **URL:** `/movies/:id`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Request Body (JSON):** Tương tự như tạo phim mới.
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Cập nhật phim thành công!",
        "data": {}
    }
    ```

### 5. Xóa phim

* **Mô tả:** Xóa một phim khỏi hệ thống (chỉ admin).
* **Method:** `DELETE`
* **URL:** `/movies/:id`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Xóa phim thành công!"
    }
    ```

### 6. Lấy phim phổ biến

* **Mô tả:** Lấy danh sách phim được xem nhiều nhất.
* **Method:** `GET`
* **URL:** `/movies/popular`
* **Query Parameters:**
    * `limit` (optional): Số lượng phim (mặc định: 10)
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Lấy danh sách phim phổ biến thành công!",
        "data": []
    }
    ```

### 7. Lấy phim mới nhất

* **Mô tả:** Lấy danh sách phim mới được thêm vào hệ thống.
* **Method:** `GET`
* **URL:** `/movies/latest`
* **Query Parameters:**
    * `limit` (optional): Số lượng phim (mặc định: 10)
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Lấy danh sách phim mới nhất thành công!",
        "data": []
    }
    ```

---

## 📚 Thể loại (Genres)

### 1. Lấy danh sách thể loại

* **Mô tả:** Lấy tất cả thể loại phim có trong hệ thống.
* **Method:** `GET`
* **URL:** `/genres`
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Lấy danh sách thể loại thành công!",
        "data": [
            {
                "_id": "60c72b2f9b1d8c001f8e4d21",
                "name": "Action",
                "slug": "action",
                "description": "Phim hành động",
                "movieCount": 50
            },
            {
                "_id": "60c72b2f9b1d8c001f8e4d22",
                "name": "Comedy",
                "slug": "comedy",
                "description": "Phim hài",
                "movieCount": 30
            }
        ]
    }
    ```

### 2. Lấy thông tin chi tiết thể loại

* **Mô tả:** Lấy thông tin chi tiết của một thể loại và danh sách phim thuộc thể loại đó.
* **Method:** `GET`
* **URL:** `/genres/:id`
* **Query Parameters:**
    * `page` (optional): Số trang (mặc định: 1)
    * `limit` (optional): Số phim mỗi trang (mặc định: 10)
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Lấy thông tin thể loại thành công!",
        "data": {
            "genre": {
                "_id": "60c72b2f9b1d8c001f8e4d21",
                "name": "Action",
                "slug": "action",
                "description": "Phim hành động"
            },
            "movies": [],
            "pagination": {
                "currentPage": 1,
                "totalPages": 5,
                "totalMovies": 50,
                "hasNext": true,
                "hasPrev": false
            }
        }
    }
    ```

### 3. Tạo thể loại mới

* **Mô tả:** Tạo một thể loại phim mới (chỉ admin).
* **Method:** `POST`
* **URL:** `/genres`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Request Body (JSON):**
    ```json
    {
        "name": "Thriller",
        "description": "Phim kinh dị, hồi hộp"
    }
    ```
* **Response - Success (201 Created):**
    ```json
    {
        "message": "Tạo thể loại thành công!",
        "data": {
            "_id": "60c72b2f9b1d8c001f8e4d23",
            "name": "Thriller",
            "slug": "thriller",
            "description": "Phim kinh dị, hồi hộp"
        }
    }
    ```

### 4. Cập nhật thể loại

* **Mô tả:** Cập nhật thông tin thể loại (chỉ admin).
* **Method:** `PUT`
* **URL:** `/genres/:id`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Request Body (JSON):** Tương tự như tạo thể loại mới.
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Cập nhật thể loại thành công!",
        "data": {}
    }
    ```

### 5. Xóa thể loại

* **Mô tả:** Xóa một thể loại khỏi hệ thống (chỉ admin).
* **Method:** `DELETE`
* **URL:** `/genres/:id`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Xóa thể loại thành công!"
    }
    ```

---

## ⚙️ Quản trị (Admin)

### 1. Thống kê tổng quan

* **Mô tả:** Lấy thống kê tổng quan của hệ thống (chỉ admin).
* **Method:** `GET`
* **URL:** `/admin/stats`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Lấy thống kê thành công!",
        "data": {
            "totalUsers": 1500,
            "totalMovies": 250,
            "totalGenres": 15,
            "totalViews": 50000,
            "recentUsers": 25,
            "recentMovies": 5,
            "popularMovies": [],
            "userGrowth": {
                "thisMonth": 120,
                "lastMonth": 95,
                "growthRate": 26.3
            }
        }
    }
    ```

### 2. Quản lý người dùng

* **Mô tả:** Lấy danh sách tất cả người dùng (chỉ admin).
* **Method:** `GET`
* **URL:** `/admin/users`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Query Parameters:**
    * `page` (optional): Số trang (mặc định: 1)
    * `limit` (optional): Số người dùng mỗi trang (mặc định: 20)
    * `search` (optional): Tìm kiếm theo username hoặc email
    * `role` (optional): Lọc theo vai trò (user/admin)
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Lấy danh sách người dùng thành công!",
        "data": {
            "users": [
                {
                    "_id": "60c72b2f9b1d8c001f8e4d1e",
                    "username": "hieprocode",
                    "email": "hieu@example.com",
                    "role": "user",
                    "avatar": "",
                    "isActive": true,
                    "createdAt": "2021-06-14T10:30:00.000Z",
                    "lastLogin": "2021-06-20T15:45:00.000Z"
                }
            ],
            "pagination": {
                "currentPage": 1,
                "totalPages": 75,
                "totalUsers": 1500,
                "hasNext": true,
                "hasPrev": false
            }
        }
    }
    ```

### 3. Cập nhật vai trò người dùng

* **Mô tả:** Thay đổi vai trò của người dùng (chỉ admin).
* **Method:** `PUT`
* **URL:** `/admin/users/:id/role`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Request Body (JSON):**
    ```json
    {
        "role": "admin"
    }
    ```
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Cập nhật vai trò người dùng thành công!",
        "data": {
            "_id": "60c72b2f9b1d8c001f8e4d1e",
            "username": "hieprocode",
            "email": "hieu@example.com",
            "role": "admin"
        }
    }
    ```

### 4. Khóa/Mở khóa tài khoản người dùng

* **Mô tả:** Khóa hoặc mở khóa tài khoản người dùng (chỉ admin).
* **Method:** `PUT`
* **URL:** `/admin/users/:id/status`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Request Body (JSON):**
    ```json
    {
        "isActive": false
    }
    ```
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Cập nhật trạng thái tài khoản thành công!",
        "data": {
            "_id": "60c72b2f9b1d8c001f8e4d1e",
            "username": "hieprocode",
            "isActive": false
        }
    }
    ```

### 5. Xóa người dùng

* **Mô tả:** Xóa tài khoản người dùng khỏi hệ thống (chỉ admin).
* **Method:** `DELETE`
* **URL:** `/admin/users/:id`
* **Headers:** `Authorization: Bearer <admin_token>`
* **Response - Success (200 OK):**
    ```json
    {
        "message": "Xóa người dùng thành công!"
    }
    ```

---

## 📝 Lưu ý chung

### Headers yêu cầu

* **Content-Type:** `application/json` (cho tất cả `POST`, `PUT` requests)
* **Authorization:** `Bearer <token>` (cho các endpoints yêu cầu xác thực)

### Mã lỗi chung

* `400 Bad Request`: Dữ liệu đầu vào không hợp lệ
* `401 Unauthorized`: Không có quyền truy cập (chưa đăng nhập hoặc token không hợp lệ)
* `403 Forbidden`: Không có quyền thực hiện hành động này
* `404 Not Found`: Không tìm thấy tài nguyên
* `409 Conflict`: Dữ liệu bị trùng lặp
* `500 Internal Server Error`: Lỗi server

### Format lỗi chung

```json
{
    "message": "Mô tả lỗi",
    "error": "Chi tiết lỗi (chỉ có trong môi trường development)"
}
```
### Phân quyền

* **Người dùng thường (user):** Có thể xem phim, tìm kiếm phim, xem thông tin cá nhân.
* **Quản trị viên (admin):** Có tất cả quyền của user + quản lý phim, thể loại, người dùng.

### Rate Limiting

* **Đăng nhập:** Tối đa 5 lần thử trong 15 phút.
* **API chung:** Tối đa 100 requests/phút cho mỗi IP.
* **Admin APIs:** Tối đa 200 requests/phút cho admin.