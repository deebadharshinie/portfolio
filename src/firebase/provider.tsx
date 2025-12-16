'use client';

import {
  createContext,
  useContext,
  type ReactNode,
  useState,
  useEffect,
} from 'react';
import type {FirebaseApp} from 'firebase/app';
import type {Auth} from 'firebase/auth';
import type {Firestore} from 'firebase/firestore';

import {FirebaseClientProvider} from './client-provider';
import {errorEmitter} from './error-emitter';

interface FirebaseContextType {
  app: FirebaseApp | null;
  auth: Auth | null;
  firestore: Firestore | null;
}

const FirebaseContext = createContext<FirebaseContextType>({
  app: null,
  auth: null,
  firestore: null,
});

export function FirebaseProvider({
  children,
  ...props
}: {
  children: ReactNode;
  app?: FirebaseApp | null;
  auth?: Auth | null;
  firestore?: Firestore | null;
}) {
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    errorEmitter.on('permission-error', (e) => {
      setError(e);
    });

    return () => {
      errorEmitter.off('permission-error', () => {});
    };
  }, []);

  if (error) {
    throw error;
  }

  // If the provider is used on the server, we need to wrap the children
  // with the client provider. This will only run on the client.
  if (typeof window === 'undefined') {
    return <FirebaseClientProvider>{children}</FirebaseClientProvider>;
  }

  return (
    <FirebaseContext.Provider
      value={{
        app: props.app ?? null,
        auth: props.auth ?? null,
        firestore: props.firestore ?? null,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebaseApp() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebaseApp must be used within a FirebaseProvider');
  }
  return context.app;
}

export function useAuth() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a FirebaseProvider');
  }
  return context.auth;
}

export function useFirestore() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirestore must be used within a FirebaseProvider');
  }
  return context.firestore;
}

export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}
