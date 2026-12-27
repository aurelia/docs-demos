import { resolve } from '@aurelia/kernel';
import { IHttpClient } from '@aurelia/fetch-client';

// The tutorial gets the data from three public APIs. The demo makes no requests to other servers, so it reads sample data in the same form from the `public` folder.
export class Api {
    private http: IHttpClient = resolve(IHttpClient);

    fetchData(url: string, error = 'Unable to fetch data') {
        return this.http.fetch(url)
            .then(r => r.ok ? r.json() : (() => { throw new Error(error) })())
    }
}
