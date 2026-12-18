import React from 'react'; import {createRoot} from 'react-dom/client';
import '@fontsource/fraunces/700.css'; import '@fontsource/nunito/400.css'; import '@fontsource/nunito/800.css';
import Admin from './admin/Admin.jsx'; import App from './App.jsx'; import './index.css';
createRoot(document.getElementById('root')).render(location.pathname.startsWith('/admin')?<Admin/>:<App/>);
