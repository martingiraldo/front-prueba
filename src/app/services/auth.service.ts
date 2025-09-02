import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    readonly WEB_URL: string = environment.serverUrl;

    constructor(private readonly _http: HttpClient) { }

    login(email: string, password: string): Observable<any> {
        return this._http.post<any>(`${this.WEB_URL}/api/user/login`, {
            email,
            password
        });
    }

}
