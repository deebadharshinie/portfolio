import {EventEmitter} from 'events';

import type {FirestorePermissionError} from './errors';

type Events = {
  'permission-error': (error: FirestorePermissionError) => void;
};

export const errorEmitter = new EventEmitter<Events>();
