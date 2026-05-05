import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Singleton {

  baseUrl:string='';

  constructor(private _http:HttpClient){
    this.baseUrl = 'http://localhost:5000/users';
  }

  getUsers(){
    return this._http.get(this.baseUrl);
  }

  post(param:any){
    let params = new HttpParams()
    .set('name',param.name)
    .set('number',param.number)
    .set('mail',param.mail)

    return this._http.post(this.baseUrl,params);
  }

  update(param:any){
    let params = new HttpParams()
    .set('id',param.id)
    .set('name',param.name)
    .set('number',param.number)
    .set('mail',param.mail)

    return this._http.put(this.baseUrl,params);
  }

    delete(id:number){
    return this._http.delete(`${this.baseUrl}/${id}`);
  }
  
}
