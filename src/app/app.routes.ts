import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConf } from './pages/list-conf/list-conf';
import { DetailConference } from './pages/detail-conference/detail-conference';
import { NotFound } from './pages/not-found/not-found';
import { UserProfile } from './sharedComponent/user-profile/user-profile';
import { FriendsList } from './sharedComponent/friends-list/friends-list';
import { Notifications } from './sharedComponent/notifications/notifications';
import { Organizer } from './pages/organizers/organizers';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'profil', component: UserProfile },
    { path: 'amis', component: FriendsList },
    { path: 'notifications', component: Notifications },
    { path: 'list', component: ListConf },
    { path: 'conference/:id', component: DetailConference },
    { path: "organizers", component: Organizer },
    { path: '**', component: NotFound },
];