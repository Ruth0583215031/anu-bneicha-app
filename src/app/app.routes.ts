import { Routes } from '@angular/router';
import { AdminPanelComponent } from './components/admin-panel/admin-panel.component';
import { ConsultingComponent } from './components/consulting/consulting.component';
import { Role } from './models';
import { roleGuard } from './guards/role.guard';
import { UserProfileComponent } from './components/user-profile/user-profile.component';

export const routes: Routes = [
    { path: '', component: UserProfileComponent },
    {
        path: 'admin-panel',
        component: AdminPanelComponent,
        data: { roles: [Role.ADMIN] },
        canActivate: [roleGuard]
    },
    {
        path: 'consulting',
        component: ConsultingComponent,
        data: { roles: [Role.PROFESSIONAL, Role.MODERATOR, Role.USER] },
        canActivate: [roleGuard]

    }
];
