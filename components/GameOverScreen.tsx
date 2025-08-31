
import React, { useEffect, useMemo } from 'react';
import { useSound } from '../hooks/useSound';

interface GameOverScreenProps {
    score: number;
    onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
    const { playSound } = useSound();
    const message = useMemo(() => {
        if (score > 80) return "¡Felicidades, eres un genio de las medidas!";
        if (score > 40) return "¡Excelente trabajo! Sigue así.";
        if (score > 0) return "¡Buen intento! ¡Puedes mejorar!";
        return "¡Ánimo! La práctica hace al maestro.";
    }, [score]);

    const messageColor = useMemo(() => {
        if (score > 80) return "text-green-400";
        if (score > 40) return "text-yellow-400";
        if (score > 0) return "text-orange-400";
        return "text-red-400";
    }, [score]);

    useEffect(() => {
        if (score > 40) {
            playSound('victory');
        } else {
            playSound('defeat');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex flex-col items-center justify-center text-center p-4 h-full w-full max-w-md mx-auto">
            <h1 className="text-5xl font-bold text-red-500 drop-shadow-lg">¡Se acabó el tiempo!</h1>
            <div className="my-8 bg-black bg-opacity-60 p-6 rounded-2xl w-full">
                <p className="text-2xl text-white">Tu puntuación final:</p>
                <p className="text-7xl font-bold my-4 text-yellow-300 drop-shadow-lg">{score}</p>
                <p className={`text-2xl font-semibold ${messageColor}`}>{message}</p>
            </div>
            <button
                onClick={onRestart}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold text-3xl py-4 px-12 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-200 ease-in-out"
            >
                Jugar de Nuevo
            </button>
        </div>
    );
};

export default GameOverScreen;
