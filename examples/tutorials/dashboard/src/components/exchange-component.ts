import { resolve } from '@aurelia/kernel';
import { Api } from '../services/api';

export class ExchangeComponent {
    private api = resolve(Api);
}
