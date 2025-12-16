
'use client';

import type {Auth} from 'firebase/auth';
import type {FirebaseApp} from 'firebase/app';
import type {Firestore} from 'firebase/firestore';
import {useEffect, useState, type ReactNode} from 'react';

import {initializeFirebase} from '.';
import {FirebaseProvider} from './provider';

type FirebaseInstances = {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

export function FirebaseClientProvider({children}: {children: ReactNode}) {
  const [firebase, setFirebase] = useState<FirebaseInstances | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const firebaseInstances = initializeFirebase();
    if (firebaseInstances) {
      setFirebase(firebaseInstances);
    }
    setInitialized(true);
  }, []);

  if (!initialized) {
    // You can show a loading skeleton here
    return null;
  }
  
  if (!firebase) {
    // Firebase is not configured, render children in a 'degraded' mode
    // where Firebase-dependent features are disabled.
    // The FirebaseProvider will handly passing null context values.
     return (
        <FirebaseProvider>
            {children}
        </FirebaseProvider>
     );
  }

  return (
    <FirebaseProvider
      app={firebase.app}
      auth={firebase.auth}
      firestore={firebase.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
