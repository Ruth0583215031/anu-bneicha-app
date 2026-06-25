import { computed, Injectable, signal } from '@angular/core';
import { Role, Sector, User } from '../models';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private _currentUser = signal<User | null>(null);

  readonly currentUser = this._currentUser.asReadonly();

  isAdmin = computed(() => {
    const user = this.currentUser(); // יכול להיות null
    return user !== null && user.role === Role.ADMIN;
  })

    loginAs (role: Role): void {
    this._currentUser.set({
      id: crypto.randomUUID(),
      name: 'Current User',
      role: role,
      sector: Sector.CHASIDI
    })
  }

}
