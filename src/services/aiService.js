import api from './api';

export const aiService = {
    chatWithCoach: async (message) => {
        const response = await api.post('/ai/chat', { message });
        return response.data;
    },
    
    checkGrammar: async (text) => {
        const response = await api.post('/ai/grammar', { text });
        return response.data;
    },

    evaluateInterview: async (question, answer) => {
        const response = await api.post('/ai/interview', { question, answer });
        return response.data;
    }
};
