import localforage from 'localforage';

// Initialize storage
localforage.config({
    name: 'RuralCareAI',
    storeName: 'offline_data',
});

// Keys
export const OFFLINE_PATIENTS_KEY = 'offline_patients';
export const OFFLINE_CONSULTATIONS_KEY = 'offline_consultations';

export const saveOfflineData = async (key, data) => {
    try {
        const existingData = (await localforage.getItem(key)) || [];
        const newData = [...existingData, { ...data, _offlineId: Date.now() }];
        await localforage.setItem(key, newData);
        return true;
    } catch (err) {
        console.error('Failed to save offline data:', err);
        return false;
    }
};

export const getOfflineData = async (key) => {
    try {
        return (await localforage.getItem(key)) || [];
    } catch (err) {
        console.error('Failed to get offline data:', err);
        return [];
    }
};

export const clearOfflineData = async (key) => {
    try {
        await localforage.removeItem(key);
        return true;
    } catch (err) {
        console.error('Failed to clear offline data:', err);
        return false;
    }
};
