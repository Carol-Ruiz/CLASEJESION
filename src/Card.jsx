import { useState } from 'react'



export default function Card() {


 const[darkMode, setDarkMode] = useState(false);

 const toggleTheme = () => { setDarkMode(!darkMode);
 }




    return (

        <div className="max-w-sm mx-auto p-6 shadow-md rounded-lg">
            <img 
            src="https://i.pravatar.cc/150?img=3"
            alt=""
            className="rounded-full w-32 h-32 mx-auto"
            />
            <h2 className="mt-4 text-2xl  font-semibold text-agray-800 text-center" >
            {' '}
            RAMON GUITIERREZ SOLER
            </h2>
            <p className="mt-2 text-gray-600 text-center">
                Desarrollador Front-End y backend apasionado por la informatica
            </p>
            <button onClick={toggleTheme} className = {`mt-4 px-4 9y-4 rounded ${darkMode ? 'bg-blue-500 text-white':'bg-gray-600 transition duration-300' }`}>CAMBIAR FONDO</button>
        </div>

    )
}           
