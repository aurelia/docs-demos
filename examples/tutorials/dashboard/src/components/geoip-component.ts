import { resolve } from '@aurelia/kernel';
import { Api } from '../services/api';

export class GeoipComponent {
    private api = resolve(Api);
}
