import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    readonly WEB_URL: string = environment.serverUrl;

    constructor(private readonly _http: HttpClient) { }

    /*Crear Maquina*/
    createUser(data: any = {}): Observable<any> {
        return this._http.post(`${this.WEB_URL}/api/user`, data)
    }

    async filtrerUsers(): Promise<any[]> {
        return await firstValueFrom(
            this._http.get<any[]>(`${this.WEB_URL}/api/user`)
        );
    }
    getUserById(id: string): Observable<any> {
        return this._http.get<any>(`${this.WEB_URL}/api/user/${id}`);
    }

    updateUser(id: string, machine: any): Observable<any> {
        return this._http.put<any>(`${this.WEB_URL}/api/machines/machinesUpdate/${id}`, machine);
    }

    deleteUser(id: string): Observable<any> {
        return this._http.delete<any>(`${this.WEB_URL}/api/user/${id}`);
    }

    async getUserNames(): Promise<any[]> {
        return await firstValueFrom(
            this._http.get<any[]>(`${this.WEB_URL}/api/user/namesUsers`)
        );
    }


}
