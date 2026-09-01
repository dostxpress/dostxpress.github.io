import { createContext, useContext } from 'react';

export const EarlyAccessContext = createContext(null);

export const useEarlyAccess = () => {
    const ctx = useContext(EarlyAccessContext);
    if (!ctx) {
        throw new Error('useEarlyAccess must be used within an EarlyAccessProvider');
    }
    return ctx;
};
