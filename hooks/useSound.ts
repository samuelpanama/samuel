import { useCallback, useRef } from 'react';

// Using free, high-quality sounds from Pixabay
const SOUND_URLS = {
    correct: 'https://cdn.pixabay.com/audio/2022/03/15/audio_2b4b57494d.mp3',
    incorrect: 'https://cdn.pixabay.com/audio/2021/08/04/audio_c8d76e1a2d.mp3',
    victory: 'https://cdn.pixabay.com/audio/2022/01/18/audio_8b42f8c543.mp3',
    defeat: 'https://cdn.pixabay.com/audio/2022/03/14/audio_a0d3311874.mp3',
    tick: 'https://cdn.pixabay.com/audio/2022/03/24/audio_2911a1b14b.mp3',
};

type SoundType = keyof typeof SOUND_URLS;

export const useSound = () => {
    const audioRefs = useRef<{[key in SoundType]?: HTMLAudioElement}>({});

    const playSound = useCallback((type: SoundType) => {
        // Create audio element on demand and cache it
        if (!audioRefs.current[type]) {
            audioRefs.current[type] = new Audio(SOUND_URLS[type]);
        }
        
        const audio = audioRefs.current[type];
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(error => console.error("Error playing sound:", error));
        }
    }, []);

    // Function to unlock audio context on mobile devices
    const initAudio = useCallback(() => {
        Object.keys(SOUND_URLS).forEach(key => {
            const type = key as SoundType;
            if (!audioRefs.current[type]) {
                const audio = new Audio(SOUND_URLS[type]);
                audio.volume = 0; // Play silently to initialize
                audio.play().catch(() => {});
                audio.pause();
                audio.volume = 1;
                audioRefs.current[type] = audio;
            }
        });
    }, []);

    return { playSound, initAudio };
};
