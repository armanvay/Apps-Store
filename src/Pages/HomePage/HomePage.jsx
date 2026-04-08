import React from 'react';
import Banner from '../../Components/Banner/Banner';
import Stats from '../../Components/Banner/Stats';
import Trending from '../../Components/Banner/Trending';

const HomePage = () => {
    return (
        <div>
           <Banner></Banner>
           <Stats></Stats>
           <Trending></Trending>

            
        </div>
    );
};

export default HomePage;