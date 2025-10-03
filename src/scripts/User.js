export default class User {

  async fetchAll(params) {
    return  await httpClient.get("/users",{
      params: params,
    }).then(response => {
      return response.data;
    }).catch(error => {
      console.log(error)
    })
  }
  async get(id) {
    console.log('get '+ id);
    let url = "/user";
    if(id){
      url+='/'+id;
    }
    return  await httpClient.get(url).then(response => {
      console.log('useDrivingStore.fetch')
      console.log(response)
      return response.data;

    }).catch(error => {
      console.log(error)
    })
  }
  async getAppointment(params) {
    console.log('getAppointment');
    console.log(params);
    return  await httpClient.get("/appointment",{
      params: params,
    }).then(response => {
      console.log(response)
      return response.data;

    }).catch(error => {
      console.log(error)
    })
  }

  setCity(){

  }
}