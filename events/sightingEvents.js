import {EventEmitter} from 'events';
import {createAlert} from './creatAlert.js';

export const sightingEvents = new EventEmitter();

sightingEvents.on('sightingAdded', createAlert);