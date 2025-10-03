<script >
    import CenteredGrid from "~/layout/CenteredGrid.vue"
    import userClass from "~/scripts/User.js"
    import {reactive} from "vue"

    const user = new userClass();

    export default {
      data() {
        return {
          data: [],
        };
      },
      methods: {
        goToUserDetail(userId) {
          console.log(userId);
          this.$router.push({ name: "user:id", params: { id: userId } });
        },
      },
      async created() {
        try {
          this.data  = await user.fetchAll();
          console.log(this.data);
          console.log('Получение');

        } catch (error) {
          console.error('Ошибка при получении данных:', error);
        }
      },
    };


    function something () {
        api
            .post('/help')
    }

</script>

<template>

        <el-card class="content-card">
            <h1>Бронирование услуг</h1>
            <p>Описание приложения</p>
            <el-button
                @click="something"
                type="primary"
                size="large"
                round
            >Get Started</el-button>
        </el-card>

      <div>
        <h1>Тестовый блок</h1>
        <h2>Все пользователи.</h2>
        <el-space direction="vertical" size="small" style="margin-top: 1em;" class="content-card">
          <table class="table">
            <tr v-for="item in data" :key="item.id">
              <td>{{ item.id }}</td>  <td>{{ item.name }}</td> <td>{{ item.nickname }}</td>
              <td><el-button size="small" type="primary" round @click="goToUserDetail(item.id)">Страница специалиста @{{ item.nickname }} </el-button></td>
            </tr>
          </table>
        </el-space>
      </div>


</template>
