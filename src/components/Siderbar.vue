<template>
    <el-aside :width="isCollapse ? '64px' : '264px'">
        <el-menu
            :collapse="isCollapse"
            :collapse-transition="false"
            default-active="2"
            class="menu-style"
        >
        <div class="brand">
            <el-image style="width: 50px; height: 50px; margin-right: 12px;" :src="iconUrl" alt="" fit="contain" />
            <div v-show="!isCollapse" class="info-card">
                <div class="brand-title">心里健康AI助手</div>
                <p class="brand-subtitle">管理后台</p>
            </div>
        </div>
            <el-menu-item @click="selectMenu" v-for="item in router.options.routes[0].children" :key="item.path" :index="item.path">
            <el-icon><component :is="item.meta.icon" /></el-icon>
            <template #title>{{ item.meta.title }}</template>
            </el-menu-item>
        </el-menu>
    </el-aside>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
const router = useRouter()
// console.log(router)
const iconUrl =  new URL('/src/assets/logo.png', import.meta.url).href

const adminStore = useAdminStore()
const isCollapse = computed(() => adminStore.isCollapse)

const selectMenu = (key) => {
    const currentRoute = router.options.routes[0]
    // console.log(key)
    router.push(`${currentRoute.path}/${key.index}`)
}
</script>
<style lang="scss" scoped>
.menu-style {
    height: 100%;
.brand {
    display: flex;
    align-items: center;
    padding: 10px;
    background-color: #f5f7fa;
    border-bottom: 1px solid #e4e7ed;
    .info-card {
        .brand-title {
            font-size: 20px;
            font-weight: bold;
            color: #303133;
            margin-bottom: 4px;
        }
        .brand-subtitle {
            font-size: 12px;
            color: #909399;
        }
    }
}}
</style>