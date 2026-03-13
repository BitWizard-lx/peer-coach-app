import React, { useState, useEffect, useRef } from 'react';

const useSpeechRecognition = () => {
    const [text, setText] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [supported, setSupported] = useState(true);
    const [error, setError] = useState('');

    // Keep the recognition instance in a ref so it is never
    // recreated or serialized through React state.
    const recognitionRef = useRef(null);
    const finalTranscriptRef = useRef('');
    const shouldBeListeningRef = useRef(false);
    const restartTimerRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            console.warn('Speech Recognition not supported in this browser');
            setSupported(false);
            return;
        }

        const rec = new SpeechRecognition();
        // Continuous ensures the mic does not auto‑stop after one short utterance.
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-US';
        rec.maxAlternatives = 1;

        rec.onstart = () => {
            console.log('Speech recognition started');
            setError('');
            setIsListening(true);
        };

        rec.onresult = (event) => {
            let interimTranscript = '';
            // Collect only final results into our running transcript
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const result = event.results[i];
                const transcriptSegment = result[0].transcript;
                if (result.isFinal) {
                    finalTranscriptRef.current += transcriptSegment + ' ';
                } else {
                    interimTranscript += transcriptSegment;
                }
            }
            const finalText = finalTranscriptRef.current.trim();
            const combined = (finalText + (interimTranscript ? ` ${interimTranscript}` : '')).trim();
            setText(combined);
        };

        rec.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            // Keep a user-friendly message; the UI will display this.
            const friendly =
                event.error === 'not-allowed' || event.error === 'service-not-allowed'
                    ? 'Microphone permission blocked. Please allow microphone access in your browser settings.'
                    : event.error === 'no-speech'
                        ? 'No speech detected. Try speaking louder and closer to the microphone.'
                        : event.error === 'audio-capture'
                            ? 'No microphone found. Check your mic connection and OS settings.'
                            : event.error === 'network'
                                ? 'Speech service network error. Check your internet connection.'
                                : `Speech error: ${event.error}`;
            setError(friendly);
            if (event.error === 'not-allowed') {
                // User blocked mic permissions — mark as unsupported so the UI shows a clear message.
                setSupported(false);
                shouldBeListeningRef.current = false;
            }
            setIsListening(false);
        };

        rec.onend = () => {
            console.log('Speech recognition ended');
            setIsListening(false);
            // Chrome often ends recognition after a short silence even in continuous mode.
            // If the user still wants to listen, restart automatically.
            if (shouldBeListeningRef.current) {
                if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current);
                restartTimerRef.current = window.setTimeout(() => {
                    try {
                        rec.start();
                    } catch (e) {
                        // If start() fails (e.g., "already started"), we'll just wait for the next click.
                        console.warn('Recognition restart failed:', e);
                    }
                }, 250);
            }
        };

        recognitionRef.current = rec;

        return () => {
            rec.onstart = null;
            rec.onresult = null;
            rec.onerror = null;
            rec.onend = null;
            if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current);
            try {
                rec.stop();
            } catch {
                // ignore
            }
        };
    }, []);

    const startListening = () => {
        const recognition = recognitionRef.current;
        if (!recognition || isListening) return;

        // Reset previous transcript when starting a new session
        finalTranscriptRef.current = '';
        setText('');
        setError('');
        shouldBeListeningRef.current = true;

        try {
            // Explicitly request audio permission first. This makes failures visible and
            // avoids "auto off" behavior when permission is blocked.
            if (navigator?.mediaDevices?.getUserMedia) {
                navigator.mediaDevices.getUserMedia({ audio: true })
                    .then((stream) => {
                        // We only need to trigger the permission prompt; SpeechRecognition
                        // uses the mic independently. Stop tracks immediately.
                        stream.getTracks().forEach((t) => t.stop());
                        recognition.start();
                    })
                    .catch((err) => {
                        console.error('getUserMedia error:', err);
                        shouldBeListeningRef.current = false;
                        setError('Microphone access failed. Please allow microphone permission and retry.');
                        setIsListening(false);
                    });
                return;
            }
            recognition.start();
        } catch (error) {
            console.error('Error starting recognition:', error);
            shouldBeListeningRef.current = false;
            setError('Could not start speech recognition. Please reload the page and try again.');
        }
    };

    const stopListening = () => {
        const recognition = recognitionRef.current;
        if (!recognition || !isListening) return;

        shouldBeListeningRef.current = false;
        try {
            recognition.stop();
        } catch (error) {
            console.error('Error stopping recognition:', error);
        }
    };

    return { text, isListening, supported, error, startListening, stopListening, setText };
};

export default useSpeechRecognition;
