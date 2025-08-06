import type { User } from '@/types';

// In a real app, this would be a database and passwords would be hashed.
// For this prototype, we'll use localStorage to simulate user persistence.

export type NewUser = Omit<User, 'id'> & { password: string };
export type StoredUser = User & { password: string };

const USERS_STORAGE_KEY = 'purchase-hub-users';

// Initialize with a default user if none exist
const initializeUsers = () => {
    if (typeof window !== 'undefined' && !localStorage.getItem(USERS_STORAGE_KEY)) {
        const defaultUser: StoredUser = {
            id: '1',
            name: 'Timeless Co.',
            email: 'seller@example.com',
            password: 'password123'
        };
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([defaultUser]));
    }
}

// Ensure users are initialized on load
if (typeof window !== 'undefined') {
    initializeUsers();
}


export const getUsers = (): StoredUser[] => {
    if (typeof window === 'undefined') return [];
    const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
};

export const addUser = (newUser: NewUser): { success: boolean; message?: string; user?: StoredUser } => {
    if (typeof window === 'undefined') return { success: false, message: "Cannot register on server" };
    
    const users = getUsers();
    if (users.some(u => u.email === newUser.email)) {
        return { success: false, message: "An account with this email already exists." };
    }

    const userToStore: StoredUser = {
        ...newUser,
        id: Date.now().toString(),
    };

    users.push(userToStore);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    return { success: true, user: userToStore };
};


export const getCurrentUser = (): User | null => {
    if (typeof window === 'undefined') return null;
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    if (loggedInUser) {
        return JSON.parse(loggedInUser);
    }
    return null;
}
