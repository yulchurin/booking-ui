<template>
    <div class="common-layout">
        <el-container>
            <el-header>
                <div style="margin-top: 0.5em;">
                    <slot name="header"></slot>
                </div>
            </el-header>
            <el-main>
                <slot />
            </el-main>
        </el-container>
    </div>
</template>

