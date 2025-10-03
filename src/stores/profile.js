import {defineStore} from 'pinia';


export const useProfileStore = defineStore('profile', {
  state: () => ({
    data: null,
    locationName:null,
    id:null,
    isLoading:false
  }),
  actions: {
    async fetch(callback) {
      console.log('===================ProfileStore.fetch ===============');
      if(this.isLoading){
        console.log('loading...');
        return;
      }
      this.isLoading = true;
      if(this.data){
       if(callback){
         callback(this.data);
       }
        return;
      }

      await httpClient.get('/user').then(response => {
        this.data = response.data;
        console.log( response );
        console.log( this.data );
        this.locationName = this.data?.city?.name ?? null;
        this.id = this.data.id;
        this.isLoading = false;
        if(callback){
          callback(this.data);
        }
      }).catch(error => {
        console.log(error);
        this.isLoading = false;
      }).finally(()=>{

      });
    },
    async update(staffData, callback) {
      console.log(staffData);
      await httpClient.put('/user', staffData).then(response => {
        console.log(response.data.data);
        this.data = response.data.data;
        this.checkPassport();
        callback ? callback(response.data) : notification.success('Данные сохранены!');
      }).catch(error => {
        console.log(error);
        notification.error(error.response.data.errors.error);
      });
    },
    reset() {
      this.data = null;
    },
  },
  persist: true,
});
