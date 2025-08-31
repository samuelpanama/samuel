
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Unit, UnitCategory } from '../types';
import { UNITS, GAME_DURATION_S, POINTS_CORRECT, POINTS_INCORRECT, POINTS_MISSED } from '../constants';
import { useSound } from '../hooks/useSound';
import HandIcon from './icons/HandIcon';
import RulerIcon from './icons/RulerIcon';

interface GameScreenProps {
    onEndGame: (finalScore: number) => void;
}

// Helper to shuffle array
const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
};

const GameScreen: React.FC<GameScreenProps> = ({ onEndGame }) => {
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(GAME_DURATION_S);
    const [currentUnit, setCurrentUnit] = useState<Unit | null>(null);
    const [unitList, setUnitList] = useState<Unit[]>(() => shuffleArray(UNITS));
    const [animationKey, setAnimationKey] = useState(0);
    const [feedback, setFeedback] = useState<{ text: string, color: string } | null>(null);

    const { playSound } = useSound();
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const unitTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const nextUnit = useCallback(() => {
        setFeedback(null);
        let nextList = unitList;
        if (nextList.length === 0) {
            nextList = shuffleArray(UNITS);
        }
        const [first, ...rest] = nextList;
        setCurrentUnit(first);
        setUnitList(rest);
        setAnimationKey(prev => prev + 1); // Reset CSS animation
    }, [unitList]);

    useEffect(() => {
        nextUnit();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    if (timerRef.current) clearInterval(timerRef.current);
                    return 0;
                }
                if (prev <= 6) {
                    playSound('tick');
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
            if (unitTimeoutRef.current) clearTimeout(unitTimeoutRef.current);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (timeLeft === 0) {
            onEndGame(score);
        }
    }, [timeLeft, onEndGame, score]);

    const handleGuess = (category: UnitCategory) => {
        if (!currentUnit) return;
        
        if (unitTimeoutRef.current) clearTimeout(unitTimeoutRef.current);

        let points;
        if (currentUnit.category === category) {
            points = POINTS_CORRECT;
            setFeedback({ text: `+${points}`, color: 'text-green-400' });
            playSound('correct');
        } else {
            points = POINTS_INCORRECT;
            setFeedback({ text: `${points}`, color: 'text-red-400' });
            playSound('incorrect');
        }
        setScore(prev => prev + points);
        setCurrentUnit(null);
        unitTimeoutRef.current = setTimeout(nextUnit, 800);
    };

    const handleMiss = useCallback(() => {
        setScore(prev => prev + POINTS_MISSED);
        playSound('incorrect');
        setFeedback({ text: `${POINTS_MISSED}`, color: 'text-orange-400' });
        setCurrentUnit(null); // Clear unit after miss
        unitTimeoutRef.current = setTimeout(nextUnit, 800);
    }, [nextUnit, playSound]);

    return (
        <div className="relative w-full h-full flex flex-col justify-between items-center overflow-hidden p-4 md:p-6">
            <header className="w-full flex justify-between items-center p-4 bg-black bg-opacity-50 rounded-2xl z-10">
                <div className="text-3xl font-bold">Puntos: <span className="text-yellow-300">{score}</span></div>
                <div className="text-3xl font-bold">Tiempo: <span className={` ${timeLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-cyan-300'}`}>{timeLeft}</span></div>
            </header>

            <div className="flex-grow w-full flex items-center justify-center">
                {currentUnit && (
                     <div
                        key={animationKey}
                        onAnimationEnd={handleMiss}
                        className="absolute top-0 animate-fall text-4xl md:text-5xl font-bold bg-white text-blue-800 px-8 py-4 rounded-2xl shadow-2xl"
                    >
                        {currentUnit.name}
                    </div>
                )}
                {feedback && (
                    <div className={`absolute text-6xl font-black transition-opacity duration-500 ease-out opacity-0 animate-feedback ${feedback.color}`}>
                        {feedback.text}
                    </div>
                )}
            </div>
            
            <footer className="w-full grid grid-cols-2 gap-4 md:gap-6 z-10">
                <button
                    onClick={() => handleGuess(UnitCategory.Arbitrary)}
                    disabled={!currentUnit}
                    className="bg-purple-600 h-32 md:h-40 text-white rounded-2xl shadow-lg flex flex-col items-center justify-center transform hover:scale-105 active:scale-95 transition-transform duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <HandIcon className="w-12 h-12 md:w-16 md:h-16" />
                    <span className="text-xl md:text-2xl font-bold mt-2">Arbitrarias</span>
                </button>
                <button
                    onClick={() => handleGuess(UnitCategory.Conventional)}
                    disabled={!currentUnit}
                    className="bg-teal-500 h-32 md:h-40 text-white rounded-2xl shadow-lg flex flex-col items-center justify-center transform hover:scale-105 active:scale-95 transition-transform duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <RulerIcon className="w-12 h-12 md:w-16 md:h-16" />
                    <span className="text-xl md:text-2xl font-bold mt-2">Convencionales</span>
                </button>
            </footer>

            <style>{`
                @keyframes fall {
                    0% { top: -10%; transform: rotate(-15deg); }
                    100% { top: 100%; transform: rotate(15deg); }
                }
                .animate-fall {
                    animation: fall 5s linear forwards;
                }
                @keyframes feedback {
                    0% { transform: translateY(0) scale(0.5); opacity: 1; }
                    100% { transform: translateY(-100px) scale(1.5); opacity: 0; }
                }
                .animate-feedback {
                    animation: feedback 0.8s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default GameScreen;
