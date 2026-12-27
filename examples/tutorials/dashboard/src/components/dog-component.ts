import { resolve } from '@aurelia/kernel';
import { Api } from '../services/api';

export class DogComponent {
    private api = resolve(Api);
}
