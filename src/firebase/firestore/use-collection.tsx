
'use client';

import type {
  DocumentData,
  FirestoreError,
  Query,
  QuerySnapshot,
} from 'firebase/firestore';
import {onSnapshot} from 'firebase/firestore';
import {useEffect, useState} from 'react';

import {errorEmitter} from '../error-emitter';
import {FirestorePermissionError} from '../errors';

type ReturnValue<T> = {
  data: T[] | null;
  loading: boolean;
  error: FirestoreError | null;
};

export function useCollection<T>(query: Query | null): ReturnValue<T> {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  useEffect(() => {
    if (!query) {
      setData(null);
      setLoading(false);
      return;
    }
    const unsubscribe = onSnapshot(
      query,
      (snapshot: QuerySnapshot<DocumentData>) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as T[];
        setData(data);
        setLoading(false);
      },
      (error: FirestoreError) => {
        setError(error);
        setLoading(false);
        const permissionError = new FirestorePermissionError({
          path: 'path' in query ? query.path : 'unknown',
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
    );
    return () => unsubscribe();
  }, [query]);

  return {data, loading, error};
}
