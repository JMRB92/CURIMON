// Browser configuration; local play never depends on Firebase.
export const onlineConfig = {
  enabled: true,
  // Enable only after deploying the verified duel rules and seeding the private answer decks.
  duelsEnabled: true,
  countRegistration: false,
  projectId: 'curimon-94262',
  firebase: {
    apiKey: 'AIzaSyBkA9-V00EUqvxhhW0VbAwYdxCmTe07oKI',
    authDomain: 'curimon-94262.firebaseapp.com',
    projectId: 'curimon-94262',
    storageBucket: 'curimon-94262.firebasestorage.app',
    messagingSenderId: '593174676961',
    appId: '1:593174676961:web:f59ff9f755166996a97ea0'
  }
};
