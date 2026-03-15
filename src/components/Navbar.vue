<template>
    <div class="navbar">
        <div class="flex-box">
            <el-button @click="handleCollapse">
                <el-icon><Expand /></el-icon>
            </el-button>
            <p class="page-title">导航栏</p>
        </div>
        <div class="flex-box">
            <el-dropdown @click="handleCommon">
                <div class="flex-box">
                    <el-avatar src="@/assets/logo.png" size="medium"></el-avatar>
                    <p class="user-name">admin</p>
                    <el-icon><ArrowDown /></el-icon>
                </div>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="logout">退出登录</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div>
</template>
<script setup>
import { useAdminStore } from '@/stores/admin'
const handleCommon = (command) => {
    console.log('点击了下拉菜单', command)
}
const adminStore = useAdminStore()
const handleCollapse = () => {
    adminStore.toggleCollapse()
}
</script>
<style lang="scss" scoped>
.navbar {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 10px;
    margin-right: -20px;
    background-color: #f5f7fa;
    border-bottom: 1px solid #e4e7ed;
    .flex-box {
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .page-title {
        font-size: 20px;
        font-weight: bold;
        color: #303133;
        margin-left: 10px;
    }
}
</style>