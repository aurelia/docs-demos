import { DI } from '@aurelia/kernel';

export interface Claim {
  type: 'read' | 'manage';
  resource: string;
}

// A stand-in for real authentication: it knows no passwords, and forgets the user on a reload.
export class AuthenticationService {
  currentClaims: Claim[] | null = null;

  login(user: string) {
    this.currentClaims = [{ type: 'read', resource: 'foo' }];
    if (user === 'admin') {
      this.currentClaims.push({ type: 'manage', resource: 'foo' });
    }
  }

  logout() {
    this.currentClaims = null;
  }

  hasClaim(type: string, resource: string): boolean {
    return this.currentClaims.some(claim => claim.type === type && claim.resource === resource);
  }
}

export interface IAuthenticationService extends AuthenticationService {}
export const IAuthenticationService = DI.createInterface<IAuthenticationService>('IAuthenticationService', x => x.singleton(AuthenticationService));
