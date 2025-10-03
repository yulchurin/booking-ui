<script setup>
    import {useOptionsStore} from "~/stores/options.js"
    import {useEnrollmentStore} from "~/stores/enroll.js"
    import MainGrid from "~/layout/MainGrid.vue"
    import {useI18n} from "vue-i18n"
    import {ref} from "vue"
    import {ArrowLeft, ArrowRight, Money, Timer} from "@element-plus/icons-vue"

    const { t } = useI18n()
    const tour = ref(true)
    const enroll = useEnrollmentStore()
    const options = useOptionsStore()
    options.getCategoryOptions()
</script>

<template>
    <MainGrid>
        <div id="set__name">
            <el-input
                size="large"
                class="mt1e"
                v-model="enroll.service.name"
                :placeholder="t('services.name')"
            />
        </div>

        <div id="set__description">
            <el-input
                size="large"
                class="mt1e"
                v-model="enroll.service.description"
                :placeholder="t('services.description')"
            />
        </div>

        <div id="set__price">
            <el-row :gutter="10" align="middle">
                <el-col :span="12">
                    <el-input-number
                        size="large"
                        class="centered_butt mt1e"
                        v-model="enroll.service.price"
                        :placeholder="t('bookings.price')"
                    />
                </el-col>
                <el-col :span="12" class="flex-center">
                    <el-text style="margin-left: 0.5em;">
                        <el-icon><Money /></el-icon>
                        {{ t('bookings.price') }}
                    </el-text>
                </el-col>
            </el-row>
        </div>

        <div id="set__duration">
            <el-row :gutter="10" align="middle">
                <el-col :span="12">
                    <el-input-number
                        size="large"
                        class="centered_butt mt1e"
                        v-model="enroll.service.duration"
                        :placeholder="t('bookings.duration')"
                        type="number"
                    />
                </el-col>
                <el-col :span="12" class="flex-center">
                    <el-text style="margin-left: 0.5em;">
                        <el-icon><Timer /></el-icon>
                        {{ t('bookings.duration') + ' (' + t('slots.minutes') + ')'}}
                    </el-text>
                </el-col>
            </el-row>
        </div>

        <div style="margin-top: 2em;" class="centered_butt">
            <el-button-group>
                <el-button
                    @click="enroll.previous()"
                    type="primary"
                    size="large"
                    :icon="ArrowLeft"
                >{{ t('previous') }}</el-button>
                <el-button
                    id="button__next"
                    @click="enroll.next()"
                    type="primary"
                    size="large"
                    :disabled="enroll.service.category === null"
                >{{ t('next') }}<el-icon class="el-icon--right"><ArrowRight /></el-icon></el-button>
            </el-button-group>
        </div>
    </MainGrid>

    <el-tour v-model="tour">
        <el-tour-step
            target="#set__name"
            title="Название"
            description="Придумайте название для услуги которую вы оказываете, чтобы клиентам было проще вас найти"
        />
        <el-tour-step
            target="#set__description"
            title="Описание"
            description="Опишите вашу услугу (опционально)"
        />
        <el-tour-step
            target="#set__price"
            title="Цена"
            description="Установите цену"
        />
        <el-tour-step
            target="#set__duration"
            title="Продолжительность"
            description="Установите продолжительность работы в минутах (это важно для бронирования свободных слотов)"
        />
        <el-tour-step
            target="#button__next"
            title="Следующее"
            description="После заполнения формы нажмите на кнопку"
        />
    </el-tour>
</template>
