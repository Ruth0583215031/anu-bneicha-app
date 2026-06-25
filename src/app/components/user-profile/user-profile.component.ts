import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Role, Sector } from '../../models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  imports: [],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss'
})
export class UserProfileComponent {

  userService = inject(UserService);
  router = inject(Router);
  Role = Role;

  sectorLabels: Record<Sector, string> = {
    [Sector.CHASIDI]: 'חסידי',
    [Sector.LITAI]: 'ליטאי',
    [Sector.SEFARADI]: 'ספרדי',
    [Sector.KLALI]: 'כללי'
  }
}
