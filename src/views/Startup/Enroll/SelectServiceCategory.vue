<script setup>
    import {useOptionsStore} from "~/stores/options.js"
    import {useEnrollmentStore} from "~/stores/enroll.js"
    import MainGrid from "~/layout/MainGrid.vue"
    import {useI18n} from "vue-i18n"
    import {ref} from "vue"

    const { t } = useI18n()
    const tour = ref(true)
    const enroll = useEnrollmentStore()
    const options = useOptionsStore()
    options.getCategoryOptions()
</script>

<template>
    <MainGrid>
        <div id="select__category">
            <el-select
                size="large"
                clearable
                v-model="enroll.service.category"
                :placeholder="t('services.category')"
                class="mt1e"
            >
                <el-option
                    v-for="item in options.categories"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
            </el-select>
        </div>

        <div style="margin-top: 2em;" class="centered_butt">
            <el-button
                id="button__next"
                @click="enroll.next()"
                :disabled="enroll.service.category === null"
                type="primary"
                size="large"
                round
            >{{ t('next') }}</el-button>
        </div>
    </MainGrid>

    <el-tour v-model="tour">
        <el-tour-step
            target="#select__category"
            title="Категория"
            description="Выберите категорию услуги которую вы оказываете, можете выбрать 'Иное' если не нашли подходящую, позже мы добавим ещё категории по запросам клиентов"
        />
        <el-tour-step
            target="#button__next"
            title="Следующее"
            description="После выбора категории нажмите на кнопку"
        />
    </el-tour>
</template>
