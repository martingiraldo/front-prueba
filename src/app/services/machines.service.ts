import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class MachineService {

    readonly WEB_URL: string = environment.serverUrl;

    constructor(private readonly _http: HttpClient) { }

    /*Crear Maquina*/
    createMachine(data: any = {}): Observable<any> {
        return this._http.post(`${this.WEB_URL}/api/machines`, data)
    }

    /*Traer Maquina*/
    async filtrerMachine(): Promise<any[]> {
        return await firstValueFrom(
            this._http.get<any[]>(`${this.WEB_URL}/api/machines`)
        );
    }
    getMachineById(id: string): Observable<any> {
        return this._http.get<any>(`${this.WEB_URL}/api/machines/${id}`);
    }

    updateMachine(id: string, machine: any): Observable<any> {
        return this._http.put<any>(`${this.WEB_URL}/api/machines/machinesUpdate/${id}`, machine);
    }

    async getMachineNames(): Promise<any[]> {
        return await firstValueFrom(
            this._http.get<any[]>(`${this.WEB_URL}/api/machines/namesMachines`)
        );
    }

}
