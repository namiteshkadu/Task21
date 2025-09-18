import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CardList from './CardList'
function App() {
  const cardData = [
    {
      title: "Mountains",
      description: "Peaceful mountain landscape",
      image: "https://images.pexels.com/photos/618833/pexels-photo-618833.jpeg",
    },
    {
      title: "Beach",
      description: "Relaxing beach view",
      image: "https://images.pexels.com/photos/994605/pexels-photo-994605.jpeg",
    },
    {
      title: "City",
      description: "Beautiful city with wonderfull view",
      image: "https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg",
    },
    {
      title: "Forest",
      description: "Dense green forest beauty",
      image: "https://images.pexels.com/photos/132428/pexels-photo-132428.jpeg",
    },
    {
      title: "Desert",
      description: "Golden desert with warm vibes",
      image: "https://images.pexels.com/photos/2100387/pexels-photo-2100387.jpeg",
    },
    {
      title: "River",
      description: "Flowing river with calm water",
      image: "https://images.pexels.com/photos/325807/pexels-photo-325807.jpeg",
    },
    {
      title: "Snow",
      description: "Frozen snowy vibes",
      image: "https://images.pexels.com/photos/1571442/pexels-photo-1571442.jpeg",
    },
    {
      title: "Village",
      description: "Traditional rural village",
      image: "https://images.pexels.com/photos/33541822/pexels-photo-33541822.jpeg",
    },
    {
      title: "Bridge",
      description: "Suspension bridge in sunset",
      image: "https://images.pexels.com/photos/1485894/pexels-photo-1485894.jpeg",
    },
    {
      title: "Lake",
      description: "Beautiful lake vibes",
      image: "https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg",
    },
    {
      title: "Temple",
      description: "Ancient temple architecture",
      image: "https://images.pexels.com/photos/14676831/pexels-photo-14676831.png",
    },
    {
      title: "Sky",
      description: "Beautiful sky and clouds",
      image: "https://images.pexels.com/photos/9035243/pexels-photo-9035243.jpeg",
    },
  ];

  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "20px 0",color:"Purple" }}>
        All The Cards Are Here.
      </h1>
      <CardList data={cardData} />
    </div>
  );
}

export default App