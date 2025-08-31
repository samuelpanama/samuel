
import React from 'react';
import { useSound } from '../hooks/useSound';

interface StartScreenProps {
    onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
    const { initAudio } = useSound();

    const handleStart = () => {
        initAudio(); // Initialize audio on first user interaction
        onStart();
    };
    
    return (
        <div className="flex flex-col items-center justify-center text-center p-4 h-full w-full max-w-md mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-yellow-300 drop-shadow-lg" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
                Palmo vs. Metro
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-cyan-300 mt-2 drop-shadow-md">
                Lluvia de Medidas
            </h2>
            <div className="bg-black bg-opacity-60 p-6 rounded-2xl mt-8 text-lg text-white shadow-2xl">
                <p className="mb-4">¡Ayuda a clasificar las unidades de medida!</p>
                <p>Una unidad caerá desde arriba. Presiona el botón de la categoría correcta <strong className="text-yellow-300">antes de que llegue al fondo</strong> para ganar puntos.</p>
                <p className="mt-2">¡Ten cuidado, las respuestas incorrectas o fallidas restan puntos!</p>
            </div>
            <button
                onClick={handleStart}
                className="mt-10 bg-green-500 hover:bg-green-600 text-white font-bold text-3xl py-4 px-12 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-200 ease-in-out"
            >
                ¡JUGAR!
            </button>
        </div>
    );
};

export default StartScreen;
