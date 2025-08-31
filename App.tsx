
import React, { useState, useCallback, useEffect } from 'react';
import { GameState } from './types';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';

const App: React.FC = () => {
    const [gameState, setGameState] = useState<GameState>(GameState.StartScreen);
    const [score, setScore] = useState(0);

    const startGame = useCallback(() => {
        setScore(0);
        setGameState(GameState.Playing);
    }, []);

    const endGame = useCallback((finalScore: number) => {
        setScore(finalScore);
        setGameState(GameState.GameOver);
    }, []);
    
    // Preload background image
    useEffect(() => {
        const img = new Image();
        img.src = 'https://picsum.photos/seed/science/1080/1920';
    }, []);

    const renderGameState = () => {
        switch (gameState) {
            case GameState.Playing:
                return <GameScreen onEndGame={endGame} />;
            case GameState.GameOver:
                return <GameOverScreen score={score} onRestart={startGame} />;
            case GameState.StartScreen:
            default:
                return <StartScreen onStart={startGame} />;
        }
    };

    return (
        <main className="w-full h-screen bg-cover bg-center font-sans text-white select-none overflow-hidden" style={{backgroundImage: "url('https://picsum.photos/seed/science/1080/1920')"}}>
             <div className="w-full h-full bg-black bg-opacity-50 flex flex-col items-center justify-center">
                {renderGameState()}
            </div>
        </main>
    );
};

export default App;
