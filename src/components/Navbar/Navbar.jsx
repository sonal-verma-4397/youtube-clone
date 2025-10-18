import React, { useEffect } from 'react';
import menu_icon from '../../assets/menu.png';
import logo from '../../assets/logo.png';
import search from '../../assets/search.png';
import upload_icon from '../../assets/upload.png';
import more_icon from '../../assets/more.png';
import notification_icon from '../../assets/notification.png';
import profile_icon from '../../assets/jack.png';
import './Navbar.css';
import { API_KEY, credentials } from '../../client_secret';

const Navbar = () => {
    const start = () => {
        // ✅ Initialize gapi client
        window.gapi.client?.init({
            apiKey: API_KEY,
            clientId: credentials.web.client_id,
            scope: 'https://www.googleapis.com/auth/youtube.readonly',
        }).then(() => {
            return window.gapi.client.request({
                path: 'https://www.googleapis.com/youtube/v3/activities?part=snippet&mine=true',
            });
        }).then(response => {
            console.log('YouTube Data:', response.result);
        }).catch(err => {
            console.error('GAPI Error:', err);
        });

        // ✅ Initialize Google Sign-In (only if google is loaded)
        if (window.google && window.google.accounts) {
            window.google.accounts.id.initialize({
                client_id: credentials.web.client_id,
                callback: (data) => {
                    console.log('Google Sign-In Data:', data);
                }
            });

            window.google.accounts.id.prompt(); // shows popup
        } else {
            console.error("Google Identity script not loaded");
        }
    };



    const handleClick = () => {
        start()
    };

    return (
        <div className='nav'>
            <img src={menu_icon} alt="" />
            <img src={logo} alt="" className='logo' />
            <div className='inp-box'>
                <input type="text" placeholder='Search' />
                <img src={search} alt="" />
            </div>
            <div className="right-nav">
                <img src={upload_icon} alt="" />
                <img src={more_icon} alt="" />
                <img src={notification_icon} alt="" />
                <img src={profile_icon} alt="" className='profile' />
            </div>
            <button onClick={handleClick} id="btn">Sign in</button>
        </div>
    );
};

export default Navbar;
