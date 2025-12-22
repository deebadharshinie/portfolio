
'use client';

import type {
  DocumentReference,
  DocumentSnapshot,
  FirestoreError,
} from 'firebase/firestore';
import {onSnapshot} from 'firebase/firestore';
import {useEffect, useState} from 'react';

import {errorEmitter} from '../error-emitter';
import {FirestorePermissionError} from '../errors';

type ReturnValue<T> = {
  data: T | null;
  loading: boolean;
  error: FirestoreError | null;
};

export function useDoc<T>(ref: DocumentReference | null): ReturnValue<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  useEffect(() => {
    if (!ref) {
      setData(null);
      setLoading(false);
      return;
    }
    const unsubscribe = onSnapshot(
      ref,
      (snapshot: DocumentSnapshot) => {
        if (snapshot.exists()) {
          const data = {id: snapshot.id, ...snapshot.data()} as T;
          setData(data);
        } else {
          setData(null);
        }
        setLoading(false);
      },
      (error: FirestoreError) => {
        setError(error);
        setLoading(false);
        const permissionError = new FirestorePermissionError({
          path: ref.path,
          operation: 'get',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
    );
    return () => unsubscribe();
  }, [ref]);

  return {data, loading, error};
}
