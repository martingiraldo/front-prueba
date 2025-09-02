import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class MaintenanceService {

    readonly WEB_URL: string = environment.serverUrl;

    constructor(private readonly _http: HttpClient) { }

    createMaintenance(data: any = {}): Observable<any> {
        return this._http.post(`${this.WEB_URL}/api/maintenance`, data)
    }

    async filtrerMaintenance(): Promise<any[]> {
        return await firstValueFrom(
            this._http.get<any[]>(`${this.WEB_URL}/api/maintenance`)
        );
    }

    getMaintenanceById(id: string): Observable<any> {
        return this._http.get<any>(`${this.WEB_URL}/api/maintenance/${id}`);
    }
    updateStatus(id: string, statusData: any): Observable<any> {
        return this._http.patch(`${this.WEB_URL}/api/maintenance/${id}/status`, statusData);
    }

}
