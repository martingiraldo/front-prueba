import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class SparepartService {

    readonly WEB_URL: string = environment.serverUrl;

    constructor(private readonly _http: HttpClient) { }

    createSparepart(data: any = {}): Observable<any> {
        return this._http.post(`${this.WEB_URL}/api/sparepart`, data)
    }

    async filtrerSparepart(): Promise<any[]> {
        return await firstValueFrom(
            this._http.get<any[]>(`${this.WEB_URL}/api/sparepart`)
        );
    }
    getSparepartById(id: string): Observable<any> {
        return this._http.get<any>(`${this.WEB_URL}/api/sparepart/${id}`);
    }

    updateSparepart(id: string, machine: any): Observable<any> {
        return this._http.put<any>(`${this.WEB_URL}/api/machines/machinesUpdate/${id}`, machine);
    }

    deleteSparepart(id: string): Observable<any> {
        return this._http.delete<any>(`${this.WEB_URL}/api/sparepart/${id}`);
    }

}
