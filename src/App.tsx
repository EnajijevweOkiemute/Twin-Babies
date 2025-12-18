import react from 'react';

const App: react.FC = () => {

return(
    <div className='min-h-screen bg-blue-500 text-gray-800'>
    {/*Navbar*/}
        <header className='flex justify-between place-items-center p-6 shadow-md'>
            <div className="text-xl font-bold"> I am bueatiful,,,</div>
            <nav className="space-x-6 text-sm font-medium">
                <a href="#babies" className="hover:text-yellow-600">Babies</a>
                <a href="#twins" className="hover:text-yellow-600">Twins</a>
                <a href="#identicals" className="hover:text-yellow-600">Identicals</a>
                <a href="#services" className="hover:text-yellow-600">Services</a>
                <a href="#contact" className="hover:text-yellow-600">Contact</a>
            </nav>
        </header>

        {/* Hero Section */}
        <main className='flex flex-col-reverse md:flex-row items-center justify-between p-10 md:p-20'>
            <div className='md:w-1/2 space-y-6'>
                <h1 className='text-4xl md:text-5xl font-bold leading-tight'>WE ARE TWINS.Our colours 
                    don't matter..I am proud. We am not ashamed of me.  
                </h1>
                <div className='flex space-x-4'>
                    <button className='bg-yellow-500 hover:bg-yellow-600 text-white font-semibold 
                        px-6 py-2 rounded shadow'>Birth Twins
                     </button>
                    <button className='border border-gray-800 hover:bg-yellow-600 text-white 
                        font-semibold px-6 py-2 rounded'>Start NOw
                    </button>
                </div>
            </div>


            {/* Image Section */}
            <div className='md:w-1/2 flex justify-center mb-10 md:mb-0'>
              <img src="/close-up-new-born-babies-sleeping.jpg" 
                alt="Bueatiful twins" 
                />
           </div>
        </main>
    </div>
)
}



export default App;