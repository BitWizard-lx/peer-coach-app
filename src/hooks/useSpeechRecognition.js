import { useState, useEffect } from 'react';

const useSpeechRecognition = () => {
    const [text, setText] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [supported, setSupported] = useState(true);
    const [recognition, setRecognition] = useState(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (SpeechRecognition) {
                const rec = new SpeechRecognition();
                rec.continuous = true;
                rec.interimResults = true;
                rec.lang = 'en-US';

                rec.onresult = (event) => {
                    let currentTranscript = '';
                    for (let i = event.resultIndex; i < event.results.length; i++) {
                        const transcriptSegment = event.results[i][0].transcript;
                        if (event.results[i].isFinal) {
                            currentTranscript += transcriptSegment + ' ';
                        } else {
                            currentTranscript += transcriptSegment;
                        }
                    }
                    setText(prev => {
                        // Just taking the current session transcript
                        // For a real app, you might want to append to existing text
                        return currentTranscript; 
                    });
                };

                rec.onend = () => {
                    setIsListening(false);
                };

                rec.onerror = (event) => {
                    console.error("Speech recognition error", event.error);
                    setIsListening(false);
                };

                setRecognition(rec);
            } else {
                setSupported(false);
            }
        }
    }, []);

    const startListening = () => {
        if (recognition && !isListening) {
            setText('');
            recognition.start();
            setIsListening(true);
        }
    };

    const stopListening = () => {
        if (recognition && isListening) {
            recognition.stop();
            setIsListening(false);
        }
    };

    return { text, isListening, supported, startListening, stopListening, setText };
};

export default useSpeechRecognition;
