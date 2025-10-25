import React, { useEffect } from 'react';
import type { Feature } from './types';
import { Icon } from './components/Icon';

const featuresData: Feature[] = [
  {
    icon: 'book',
    title: 'Study Buddies Group',
    description: 'A space to learn smarter together, not struggle alone.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: 'tech',
    title: 'Tech Tuesday',
    description: 'Where curiosity meets innovation.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: 'mic',
    title: 'TED-Style Student Talks',
    description: 'Your ideas deserve a stage.',
    color: 'bg-red-100 text-red-600',
  },
  {
    icon: 'lightbulb',
    title: 'Festival of Ideas',
    description: 'Monthly themes that bring creativity and collaboration to life.',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: 'chat',
    title: 'Debates & Language Practice Evenings',
    description: 'Where we sharpen our thinking and expand our communication through fun.',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    icon: 'movie',
    title: 'Slumber Nights & Movie Nights',
    description: 'Because community also means laughter, popcorn, and memories.',
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    icon: 'hike',
    title: 'Weekend Hikes & Trips',
    description: 'Let’s take the student spirit beyond the campus gates.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: 'fitness',
    title: 'Fitness Friday',
    description: 'Because energy fuels focus.',
    color: 'bg-red-100 text-red-600',
  },
  {
    icon: 'heart',
    title: 'Mental Health Week',
    description: 'A week of real conversations, support, and healing.',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: 'newspaper',
    title: 'SIT Newspaper',
    description: 'Stories that reflect us, by us.',
    color: 'bg-gray-100 text-gray-600',
  },
  {
    icon: 'podcast',
    title: 'Student Podcast',
    description: 'Amplifying student voices and sharing our ideas with the world.',
    color: 'bg-yellow-100 text-yellow-600',
  },
];

const Header: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-transparent text-gray-800">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">M</div>
          <h1 className="text-xl font-bold">Mahilet for Student Body President</h1>
        </div>
        <nav className="hidden md:flex space-x-8">
          <button onClick={() => scrollTo('initiatives')} className="hover:text-blue-600 transition-colors">Initiatives</button>
          <button onClick={() => scrollTo('quote')} className="hover:text-blue-600 transition-colors">Why President?</button>
        </nav>
      </div>
    </header>
  );
};

const Hero: React.FC = () => (
  <section id="vision" className="relative bg-gradient-to-br from-blue-50 to-cyan-50 pt-32 pb-16 overflow-hidden">
    <div className="absolute inset-0 -z-0">
      <div className="absolute top-[20%] left-[10%] w-32 h-32 bg-blue-200 rounded-full opacity-30 animate-float" style={{ animationDelay: '0s' }}></div>
      <div className="absolute top-[60%] right-[15%] w-48 h-48 bg-cyan-200 rounded-full opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-[10%] left-[25%] w-24 h-24 bg-blue-200 rounded-full opacity-30 animate-float" style={{ animationDelay: '4s' }}></div>
      <div className="absolute bottom-[20%] right-[45%] w-16 h-16 bg-cyan-200 rounded-full opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
    </div>
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12 relative z-10">
      <div className="md:w-1/2 text-center md:text-left">
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Leadership Through <span className="text-blue-600">Connection</span>
        </h2>
        <p className="mt-6 text-lg text-gray-600">
          Hey friends, For me, leadership isn’t about titles, it’s about building. Building moments, ideas, and spaces that last. I’m running for Student Body President because I believe our campus can be more than classrooms and assignments; it can be a living community that challenges us, connects us, and celebrates who we are.
        </p>
        <button className="mt-8 bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-transform transform hover:scale-105 shadow-lg">
          Vote Mahilet for President
        </button>
      </div>
      <div className="md:w-1/2 flex justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-blue-300 rounded-3xl transform -rotate-6"></div>
          <div className="relative bg-white p-2 rounded-3xl shadow-2xl">
            <img 
              src="1.jpg" 
              alt="Mahilet" 
              className="rounded-2xl"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-sm font-semibold py-2 px-4 rounded-full shadow-md">
              Mahilet for President
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

interface FeatureCardProps {
  feature: Feature;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col items-start">
    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${feature.color}`}>
      <Icon name={feature.icon} className="w-6 h-6" />
    </div>
    <h3 className="text-lg font-bold mt-4 text-gray-900">{feature.title}</h3>
    <p className="text-gray-600 mt-2">{feature.description}</p>
  </div>
);


const Initiatives: React.FC = () => (
  <section id="initiatives" className="py-20 bg-gray-50">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-4xl font-extrabold text-gray-900">What I’m Building With You</h2>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 text-left">
        {featuresData.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </div>
    </div>
  </section>
);


const Quote: React.FC = () => (
  <section id="quote" className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
    <div className="container mx-auto px-6 text-center max-w-4xl">
      <div className="relative">
        <svg className="absolute top-0 left-0 w-12 h-12 text-blue-300 opacity-80 transform -translate-y-4 -translate-x-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 17h3l2-4V7H5v6h3l-2 4zm8 0h3l2-4V7h-6v6h3l-2 4z"></path>
        </svg>
        <p className="text-lg md:text-xl font-medium italic leading-relaxed text-blue-100">
          "I was asked, why not run for another position? Why president? Because I believe in connection, in seeing how every part of our student life fits together. I’m not just here to lead an event or manage a team; I want to build a structure where all our efforts, from innovation to well being, connect and strengthen one another. That’s what leadership means to me. Let’s make our time here unforgettable."
        </p>
        <svg className="absolute bottom-0 right-0 w-12 h-12 text-blue-300 opacity-80 transform translate-y-8 translate-x-4 rotate-180" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 17h3l2-4V7H5v6h3l-2 4zm8 0h3l2-4V7h-6v6h3l-2 4z"></path>
        </svg>
      </div>
      <div className="mt-8 flex items-center justify-center space-x-4">
        <img src="1.jpg" alt="Mahilet" className="w-15 h-16 rounded-lg border-2 border-white"/>
        <div>
          <p className="font-bold text-lg">Mahilet</p>
          <p className="text-blue-200">Student Body President Candidate</p>
        </div>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
    <footer className="bg-slate-800 text-slate-300">
        <div className="container mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="text-center md:text-left mb-4 md:mb-0">
                    <div className="flex items-center justify-center md:justify-start space-x-3 mb-2">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">M</div>
                        <h2 className="text-xl font-bold text-white">Mahilet for Student Body President</h2>
                    </div>
                    <p className="text-slate-400">Building Integrity. Inspiring Change.</p>
                </div>
                <div className="flex items-center space-x-4">
                    <a href="https://www.instagram.com/mahilet.al" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-slate-400 hover:text-white transition-colors">
                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.25-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.441c-3.171 0-3.543.01-4.78.067-2.673.123-3.993 1.442-4.116 4.116-.057 1.235-.067 1.604-.067 4.78s.01 3.545.067 4.78c.123 2.673 1.443 3.993 4.116 4.116 1.237.057 1.609.067 4.78.067s3.545-.01 4.78-.067c2.673-.123 3.993-1.443 4.116-4.116.057-1.235.067-1.604.067-4.78s-.01-3.545-.067-4.78c-.123-2.673-1.443-3.993-4.116-4.116-1.235-.057-1.609-.067-4.78-.067zm0 3.462c-2.761 0-5 2.239-5 5s2.239 5 5 5 5-2.239 5-5-2.239-5-5-5zm0 8.561c-1.956 0-3.561-1.605-3.561-3.561s1.605-3.561 3.561-3.561 3.561 1.605 3.561 3.561-1.605 3.561-3.561 3.561zm4.908-8.561c-.742 0-1.342.6-1.342 1.342s.6 1.342 1.342 1.342 1.342-.6 1.342-1.342-.6-1.342-1.342-1.342z"></path>
                        </svg>
                    </a>
                    <a href="https://t.me/Mahiletal" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="text-slate-400 hover:text-white transition-colors">
                         <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
                            <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15.91L18.23 17.6c-.4 1.39-1.29 1.7-2.18.94l-5.02-3.88-2.5 2.41c-.24.24-.45.46-.8.46-.42 0-.6-.19-.68-.6Z"></path>
                         </svg>
                    </a>
                </div>
            </div>
            <hr className="my-6 border-slate-600" />
            <p className="text-center text-sm text-slate-400">© 2025 Mahilet for Student Body President. All rights reserved.</p>
        </div>
    </footer>
);

export default function App() {
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      document.body.style.setProperty('--mouse-x', `${event.clientX}px`);
      document.body.style.setProperty('--mouse-y', `${event.clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="bg-white font-sans">
      <Header />
      <main>
        <Hero />
        <Initiatives />
        <Quote />
      </main>
      <Footer />
    </div>
  );
}