
import React from 'react';
import Header from './components/Header';
import MembershipForm from './components/MembershipForm';
import Chatbot from './components/Chatbot';

// Placeholder icons for demonstration
const BookOpenIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" /></svg>;
const GlobeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 16.707l-1.414-1.414M17.707 16.707l-1.414-1.414M12 21v-4M4.22 10.22l1.41-1.41M18.37 10.22l1.41-1.41" /></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.28-1.25-1.457-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.28-1.25 1.457-1.857M12 12a3 3 0 100-6 3 3 0 000 6z" /></svg>;
const FlagIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6H8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" /></svg>;
const HeartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>;
const MegaphoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.236 9.168-5.514C18.378 1.21 18.75 1 19.16 1h.34c.552 0 1 .448 1 1v12c0 .552-.448 1-1 1h-.34c-.41 0-.782-.21-1.028-.514A7.995 7.995 0 0110.832 15H7a4.001 4.001 0 01-1.564-.317z" /></svg>;
const UserPlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7zM20 8v6m-3-3h6" /></svg>;


const App: React.FC = () => {
    return (
        <div className="font-sans">
            <Header />
            <main>
                {/* Hero Section */}
                <section className="relative h-[60vh] md:h-[80vh] bg-cover bg-center text-white flex items-center justify-center" style={{ backgroundImage: "url(https://picsum.photos/1600/900?image=1011)" /* Placeholder for fishing-boat.png */ }}>
                    <div className="absolute inset-0 bg-black/50"></div>
                    <div className="relative text-center p-6 z-10">
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg">
                            Join the Journey – Building a Boarding School in Tio, Eritrea
                        </h1>
                        <p className="mt-4 text-xl md:text-2xl font-light drop-shadow-md">
                            "Education is the cornerstone of nation-building."
                        </p>
                        <a href="#join-us" onClick={(e) => { e.preventDefault(); document.querySelector('#join-us')?.scrollIntoView({ behavior: 'smooth' }); }} className="mt-8 inline-block bg-brand-green hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-110 shadow-lg">
                            Pledge Your Support
                        </a>
                    </div>
                </section>
                
                {/* About Section */}
                <section id="about" className="py-20 bg-white">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl font-bold text-brand-blue mb-4">About the Project</h2>
                        <div className="max-w-3xl mx-auto text-lg text-gray-700 font-body space-y-4">
                            <p>Tio is a beautiful coastal sub-zone in Eritrea’s Southern Red Sea Region, blessed with a long, clean shoreline rich in marine life. Its people are hardworking fishermen whose main livelihood comes from the sea.</p>
                            <p>However, the children of Tio face a challenge: access to education. Many live too far from schools or move frequently due to the nature of their families’ work. That’s why British Eritreans from 12 cities across the UK have come together with one shared vision: To build a Boarding School in Tio — so that no child is left behind.</p>
                        </div>
                    </div>
                </section>
                
                {/* Why It Matters Section */}
                <section id="why-matters" className="py-20 bg-brand-light">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl font-bold text-brand-blue text-center mb-12">Why This Project Matters</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                                <BookOpenIcon/>
                                <h3 className="text-xl font-semibold text-gray-800 mt-4">Education for All</h3>
                                <p className="mt-2 text-gray-600 font-body">Every child deserves the opportunity to learn, dream, and contribute to Eritrea’s future.</p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                                <GlobeIcon/>
                                <h3 className="text-xl font-semibold text-gray-800 mt-4">Bridging Distance</h3>
                                <p className="mt-2 text-gray-600 font-body">A boarding school ensures that even children in remote areas can study safely and consistently.</p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                                <UsersIcon/>
                                <h3 className="text-xl font-semibold text-gray-800 mt-4">Nation-Building</h3>
                                <p className="mt-2 text-gray-600 font-body">We must be part of building and shaping the nation our children will inherit.</p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow-md text-center">
                                <FlagIcon/>
                                <h3 className="text-xl font-semibold text-gray-800 mt-4">Pride and Legacy</h3>
                                <p className="mt-2 text-gray-600 font-body">This project is a symbol of unity, love, and responsibility toward our homeland.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Gallery Section */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-6">
                         <h2 className="text-3xl font-bold text-brand-blue text-center mb-12">A Glimpse of Tio's Community</h2>
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            <img src="https://picsum.photos/600/400?image=10" alt="Children playing football in Tio" className="rounded-lg shadow-lg object-cover w-full h-64 hover:scale-105 transition-transform duration-300"/>
                            <img src="https://picsum.photos/600/400?image=20" alt="Students in a classroom" className="rounded-lg shadow-lg object-cover w-full h-64 hover:scale-105 transition-transform duration-300"/>
                            <img src="https://picsum.photos/600/400?image=30" alt="Community gathering for volleyball" className="rounded-lg shadow-lg object-cover w-full h-64 sm:col-span-2 lg:col-span-1 hover:scale-105 transition-transform duration-300"/>
                         </div>
                    </div>
                </section>

                {/* How to Take Part Section */}
                <section id="take-part" className="py-20 bg-brand-blue text-white">
                     <div className="container mx-auto px-6 text-center">
                         <h2 className="text-3xl font-bold mb-12">How You Can Take Part</h2>
                         <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
                            <div className="flex flex-col items-center">
                                <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mb-4"><HeartIcon /></div>
                                <h3 className="text-2xl font-semibold mb-2">Donate</h3>
                                <p className="font-body">Every pound builds hope. Contribute at least £200 toward the project.</p>
                            </div>
                             <div className="flex flex-col items-center">
                                <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mb-4"><MegaphoneIcon/></div>
                                <h3 className="text-2xl font-semibold mb-2">Spread the Word</h3>
                                <p className="font-body">Share this campaign in your community, local associations, and social media.</p>
                            </div>
                             <div className="flex flex-col items-center">
                                <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mb-4"><UserPlusIcon/></div>
                                <h3 className="text-2xl font-semibold mb-2">Be an Ambassador</h3>
                                <p className="font-body">Inspire others to join the cause — nation-building belongs to all of us.</p>
                            </div>
                         </div>
                     </div>
                </section>
                
                {/* Join Us / Form Section */}
                <section id="join-us" className="py-20 bg-brand-light">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl font-bold text-brand-blue text-center mb-4">Pledge Your Support Today</h2>
                        <p className="text-center text-lg text-gray-700 mb-10 max-w-3xl mx-auto font-body">Join us in this historic project. Fill out the form below to register your commitment. Together, we can make a lasting difference.</p>
                        <div className="max-w-4xl mx-auto">
                            <MembershipForm />
                        </div>
                    </div>
                </section>
                
                <Chatbot />
            </main>

            <footer className="bg-gray-800 text-white py-10">
                <div className="container mx-auto px-6 text-center font-body">
                    <p className="font-bold text-lg">“We fought for independence. Now we build for prosperity.”</p>
                    <p className="mt-4 text-gray-400">Let’s make Tio a beacon of hope — where the sea meets the light of education.</p>
                    <p className="mt-6 text-sm text-gray-500">For more information or to contribute, please contact your local Eritrean community representative or our National Coordination Committee.</p>
                    <p className="mt-2 text-sm text-gray-500">&copy; {new Date().getFullYear()} British Eritrean Community Organisation Network (BECON-UK). All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export default App;
