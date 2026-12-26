import { route } from '@aurelia/router';
import { routes } from './routes';

@route({ routes, fallback: 'not-found-route' })
export class RouteAndViewport {}
