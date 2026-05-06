import React, { useState } from 'react';
import './Hero.css';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';

const menu = [
  {
    name: 'Classic Domino’s Pizza',
    shortName: 'PIZZA',
    subtext: 'Cheesy. Hot. Oven-fresh.',
    description: 'Indulge in Domino’s Classic Pizza — baked to golden perfection with a crispy crust, rich tomato sauce, and layers of stretchy mozzarella cheese, delivering a warm, comforting bite every time.',
    image: './images/pizza.png',
   imageWidth: '880px',
imageHeight: '737px',
    gradient: 'linear-gradient(to bottom, #1E3A8A 70%, #C8102E 55%)',
    backgrounds: [
      { src: './images/pz3.png', width: '400px', height: '400px', top: '-100px', left: '-100px' },
      { src: './images/pz2.png', width: '400px', height: '400px', top: '-14%', left: '82%' },
      { src: './images/pz1.png', width: '400px', height: '400px', top: '-150px', left: '40%' },
      { src: './images/pz3.png', width: '400px', height: '400px', top: '67%', left: '76%' },
      { src: './images/pz2.png', width: '400px', height: '400px', top: '70%', left: '-8%' },
      { src: './images/pz1.png', width: '400px', height: '400px', top: '50%', left: '590px' },
    ]
  },
  {
    name: 'Creamy Delight Pasta',
    shortName: 'PASTA',
    subtext: 'Creamy. Flavorful. Fresh.',
    description: 'Savor the Creamy Delight Pasta — perfectly cooked pasta tossed in a rich, velvety sauce, garnished with fresh basil, grated parmesan, and your choice of vegetables or chicken, delivering a mouth-watering, restaurant-quality experience in every bite.',
    image: './images/pasta.png',
    imageWidth: '800px',
    imageHeight: '560px',
    gradient: 'linear-gradient(to bottom, #F4C27A 70%, #D95D39 55%)',
    backgrounds: [
      { src: './images/pp1.png', width: '400px', height: '400px', top: '-2%', left: '-8%' },
      { src: './images/pp2.png', width: '400px', height: '400px', top: '-4%', left: '80%' },
      { src: './images/pp3.png', width: '400px', height: '400px', top: '-8%', left: '40%' },
      { src: './images/pp1.png', width: '400px', height: '400px', top: '70%', left: '70%' },
      { src: './images/pp2.png', width: '400px', height: '400px', top: '60%', left: '30%' },
      { src: './images/pp3.png', width: '400px', height: '400px', top: '70%', left: '0' },
    ]
  },  
  {
    name: 'Classic Juicy Burger',
    shortName: 'BURGER',
    subtext: 'Juicy. Loaded. Irresistible.',
    description: 'Bite into the Classic Juicy Burger — stacked with a perfectly grilled patty, fresh crisp veggies, melted cheese, and a soft toasted bun, delivering bold flavor and satisfaction in every bite.',
    image: './images/burger.png',
imageWidth: '770px',
imageHeight: '660px',
    gradient: 'linear-gradient(to bottom, #5A2A0C 70%, #C65A1E 55%)',
    backgrounds: [
      { src: './images/b1.png', width: '400px', height: '400px', top: '-150px', left: '1%' },
      { src: './images/b1.png', width: '400px', height: '400px', top: '70%', left: '-2%' },
      { src: './images/b2.png', width: '400px', height: '400px', top: '70%', left: '72%' },
      { src: './images/b2.png', width: '400px', height: '400px', top: '-9%', left: '75%' },
    ]
  },
  {
    name: 'Domino’s Choco Lava Cake',
    shortName: 'DESSERT',
    subtext: 'Warm. Gooey. Chocolatey.',
    description: 'Indulge in Domino’s Choco Lava Cake — a soft, rich chocolate cake with a molten chocolate center that flows with every bite, served warm for the perfect sweet ending to your meal.',
    image: './images/cake.png',
    imageWidth: '700px',
    imageHeight: '600px',
    gradient: 'linear-gradient(to bottom, #3A1C1C 70%, #6B2A2A 55%)',
    backgrounds: [
      { src: './images/c1.png', width: '400px', height: '400px', top: '-60px', left: '-7%' },
      { src: './images/c2.png', width: '400px', height: '400px', top: '-9%', left: '80%' },
      { src: './images/c3.png', width: '400px', height: '400px', top: '-10%', left: '40%' },
      { src: './images/c1.png', width: '400px', height: '400px', top: '72%', left: '80%' },
      { src: './images/c2.png', width: '400px', height: '400px', top: '72%', left: '5%' },
      { src: './images/c3.png', width: '400px', height: '400px', top: '68%', left: '34%' },
    ]
  },
  {
    name: 'Classic Garlic Bread',
    shortName: 'SIDES',
    subtext: 'Buttery. Crispy. Aromatic.',
    description: 'Relish Domino’s Classic Garlic Bread — oven-baked to a perfect golden crunch, brushed with rich garlic butter and sprinkled with aromatic herbs, delivering a warm, flavorful bite every time.',
    image: './images/garlic.png',
    imageWidth: '700px',
    imageHeight: '700px',
    gradient: 'linear-gradient(to bottom, #C68642 70%, #8B5A2B 55%)',
    backgrounds: [
      { src: './images/g1.png', width: '400px', height: '400px', top: '-60px', left: '-7%' },
      { src: './images/g2.png', width: '400px', height: '400px', top: '-9%', left: '80%' },
      { src: './images/g3.png', width: '400px', height: '400px', top: '-10%', left: '40%' },
      { src: './images/g1.png', width: '400px', height: '400px', top: '72%', left: '80%' },
      { src: './images/g2.png', width: '400px', height: '400px', top: '72%', left: '5%' },
      { src: './images/g3.png', width: '400px', height: '400px', top: '68%', left: '34%' },
    ]
  }, 
  {
    name: 'Domino’s Classic French Fries',
    shortName: 'FRIES',
    subtext: 'Crispy. Golden. Irresistible.',
    description: 'Enjoy Domino’s Classic French Fries — perfectly fried to a crispy golden finish on the outside and soft on the inside, lightly seasoned with salt to deliver a satisfying crunch in every bite.',
    image: './images/fries.png',
  imageWidth: '720px',
imageHeight: '702px',
    gradient: 'linear-gradient(to bottom, #F4B400 70%, #C68642 55%)',
    backgrounds: [
      { src: './images/f1.png', width: '380px', height: '380px', top: '-120px', left: '-90px' },
      { src: './images/f2.png', width: '380px', height: '380px', top: '-18%', left: '82%' },
      { src: './images/f3.png', width: '380px', height: '380px', top: '-160px', left: '42%' },
      { src: './images/f1.png', width: '380px', height: '380px', top: '70%', left: '78%' },
      { src: './images/f2.png', width: '380px', height: '380px', top: '72%', left: '-6%' },
      { src: './images/f3.png', width: '380px', height: '380px', top: '70%', left: '580px' },
    ]
  }
];

const Hero = () => {
  const [direction, setDirection] = useState(1); 
  const [prev, setPrev] = useState(0);
  const [current, setCurrent] = useState(0);
  const drink = menu[current];

  const handleNext = () => {
    setDirection(1);
    setPrev(current);
    setCurrent((prev) => (prev + 1) % menu.length);
  };

  const handlePrev = () => { 
    setDirection(-1);
    setPrev(current);
    setCurrent((prev) => (prev - 1 + menu.length) % menu.length);
  };

  return (
    <div className="hero">
      <div className="gradient-wrapper">
        <div
          className="hero-gradient"
          style={{ background: menu[prev].gradient }}
        />

        <motion.div
          key={menu[current].name + '-gradient'}
          className="hero-gradient"
          style={{ background: menu[current].gradient }}
          initial={{ x: direction === 1 ? '-100%' : '100%' }}
          animate={{ x: 0 }}
          exit={{ x: direction === 1 ? '100%' : '-100%' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      </div>
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.div
          key={drink.shortName}
          className="drink-bg-word"
          initial={{ x: direction === 1 ? '-50%' : '50%', y: '-50%', opacity: 0 }}
          animate={{ x: '-50%', y: '-50%', opacity: 1 }}
          exit={{ x: direction === 1 ? '50%' : '-50%', y: '-50%', opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        >
          {drink.shortName}
        </motion.div>
      </AnimatePresence>

      <div className="hero-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={drink.name + '-heading'}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="drink-title">{drink.name}</h1>
            <h3 className="drink-subtext">{drink.subtext}</h3>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.p
            key={drink.name + '-desc'}
            className="hero-text"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {drink.description}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Main Image Container Fix */}
      <div className="hero-img-container">
        <AnimatePresence mode="wait">
          <motion.img
            key={drink.name + '-img'}
            src={drink.image}
            alt={drink.name}
            className="hero-img"
            initial={{ x: direction === 1 ? 300 : -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction === 1 ? -300 : 300, opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              width: drink.imageWidth,
              height: drink.imageHeight,
            }}
          />
        </AnimatePresence>
      </div>

      <div className="arrows">
        <button className="arrow left" onClick={handlePrev}>←</button>
        <button className="arrow right" onClick={handleNext}>→</button>
      </div>

      <AnimatePresence mode="wait">
        {drink.backgrounds.map((bg, index) => {
          const isTop = index < 3;

          return (
            <motion.img
              
             key={drink.name + '-bg-' + index} 
              src={bg.src}
              alt=""
              className={`bg bg${index}`}
              style={{
                width: bg.width,
                height: bg.height,
                position: 'absolute',
                top: bg.top,
                left: bg.left,
                zIndex: 1,
                opacity: 0.4
              }}
              initial={{ y: isTop ? -100 : 100, opacity: 0 }}
              animate={{ y: 0, opacity: 0.4 }}
              exit={{ y: isTop ? -100 : 100, opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default Hero;