import { Component, OnInit } from '@angular/core';
import { ApiService, User } from '../../services/api.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  helloMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.hello().subscribe((text: string) => (this.helloMessage = text));
    this.api.getUsers().subscribe((list: User[]) => (this.users = list));
  }
}