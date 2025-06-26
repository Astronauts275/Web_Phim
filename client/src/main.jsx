import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// BƯỚC 1: IMPORT PROVIDER TỪ REACT-REDUX VÀ STORE TỪ REDUX CỦA BẠN
import { Provider } from 'react-redux';
import { store } from './redux/store.js';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        {/* BƯỚC 2: BAO BỌC TOÀN BỘ ỨNG DỤNG <APP /> BẰNG <PROVIDER> */}
        {/* Việc này sẽ "cung cấp" kho Redux cho tất cả các component con bên trong App */}
        <Provider store={store}>
            <App />
        </Provider>
    </React.StrictMode>
);
