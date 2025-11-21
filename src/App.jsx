import React from 'react';
import Navbar from './components/Navbar';
import CategoryBar from './components/CategoryBar';
import ListingCard from './components/ListingCard';
import Footer from './components/Footer';
import './App.css';

const listings = [
  {
    id: 1,
    location: 'Abiansemal, Indonesia',
    distance: '1,234 kilometers away',
    dates: 'Oct 15 - 20',
    price: '356',
    rating: '4.88',
    image: 'https://a0.muscache.com/im/pictures/e25a9b25-fa98-4160-bfd1-039287bf38b6.jpg',
    guestFavorite: true,
  },
  {
    id: 2,
    location: 'Tambon Thep Krasattri, Thailand',
    distance: '2,500 kilometers away',
    dates: 'Nov 2 - 7',
    price: '120',
    rating: '4.92',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-53527836/original/23f04063-5423-439d-a46c-548b90733283.jpeg',
    guestFavorite: false,
  },
  {
    id: 3,
    location: 'Sidemen, Indonesia',
    distance: '1,200 kilometers away',
    dates: 'Dec 10 - 15',
    price: '210',
    rating: '4.99',
    image: 'https://a0.muscache.com/im/pictures/4a596c9b-1915-4d06-9639-13e550373953.jpg',
    guestFavorite: true,
  },
  {
    id: 4,
    location: 'Ubud, Indonesia',
    distance: '1,210 kilometers away',
    dates: 'Jan 5 - 10',
    price: '85',
    rating: '4.75',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-21448968/original/67712323-3447-428c-b253-89c4802e0848.jpeg',
    guestFavorite: false,
  },
  {
    id: 5,
    location: 'Kecamatan Ubud, Indonesia',
    distance: '1,215 kilometers away',
    dates: 'Feb 14 - 19',
    price: '450',
    rating: '5.0',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-47501266/original/36753881-7638-4180-be09-54a96409f939.jpeg',
    guestFavorite: true,
  },
  {
    id: 6,
    location: 'Badung, Indonesia',
    distance: '1,240 kilometers away',
    dates: 'Mar 1 - 6',
    price: '195',
    rating: '4.85',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-35399437/original/1402124c-24d5-4240-a966-946769002997.jpeg',
    guestFavorite: false,
  },
  {
    id: 7,
    location: 'Gianyar, Indonesia',
    distance: '1,220 kilometers away',
    dates: 'Apr 10 - 15',
    price: '320',
    rating: '4.95',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-52388232/original/a5f6216c-f5d4-4033-9064-952854154279.jpeg',
    guestFavorite: true,
  },
  {
    id: 8,
    location: 'Singaraja, Indonesia',
    distance: '1,260 kilometers away',
    dates: 'May 20 - 25',
    price: '150',
    rating: '4.80',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-838635477970406073/original/8652d229-8200-4201-8802-2741061366b2.jpeg',
    guestFavorite: false,
  },
  {
    id: 9,
    location: 'Denpasar, Indonesia',
    distance: '1,230 kilometers away',
    dates: 'Jun 5 - 10',
    price: '280',
    rating: '4.90',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-53285546/original/d1718448-5278-4438-8764-1c8813486352.jpeg',
    guestFavorite: true,
  },
  {
    id: 10,
    location: 'Tabanan, Indonesia',
    distance: '1,250 kilometers away',
    dates: 'Jul 15 - 20',
    price: '175',
    rating: '4.82',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-606566468736816353/original/6625525f-3352-4480-832e-245242575313.jpeg',
    guestFavorite: false,
  },
  {
    id: 11,
    location: 'Bangli, Indonesia',
    distance: '1,210 kilometers away',
    dates: 'Aug 1 - 6',
    price: '225',
    rating: '4.88',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-881806620306386283/original/7505478e-a1b9-4f9d-8291-623443005465.jpeg',
    guestFavorite: true,
  },
  {
    id: 12,
    location: 'Klungkung, Indonesia',
    distance: '1,225 kilometers away',
    dates: 'Sep 10 - 15',
    price: '190',
    rating: '4.86',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-51809333/original/0da70267-d9da-4efb-9123-2714b651c9fd.jpeg',
    guestFavorite: false,
  },
];

function App() {
  return (
    <div className="app">
      <Navbar />
      <CategoryBar />
      <main className="main-content container">
        <div className="listings-grid">
          {listings.map(listing => (
            <ListingCard key={listing.id} data={listing} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
