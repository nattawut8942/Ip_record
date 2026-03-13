// Simple authentication service without Firebase
// For demo purposes, we'll use a simple user object

export const auth = {
  currentUser: {
    uid: 'anonymous-user',
    isAnonymous: true,
    email: null
  }
};

export const signInAnonymously = () => {
  return Promise.resolve(auth.currentUser);
};

export const onAuthStateChanged = (auth, callback) => {
  // Immediately call callback with current user
  callback(auth.currentUser);
  
  // Return unsubscribe function
  return () => {};
};

export const signOut = () => {
  return Promise.resolve();
};
