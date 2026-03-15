<template>
  <div class="backend-layout">
    <el-container class="main-content">
      <Siderbar></Siderbar>
      <el-container>
        <el-header>
            <Navbar></Navbar>
        </el-header>
        <el-main class="main-content">
            <router-view class="content-container"></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script setup>
import Siderbar from '@/components/Siderbar.vue'
import Navbar from '@/components/Navbar.vue'
</script>
<style lang="scss" scoped>
.backend-layout {
  .el-header {
    height: 74px !important;
  }
  height: 100vh;
  .main-content {
    height: 100%;
    ::v-deep .el-aside {
      height: 100%;
    }
    .content-container {
      min-height: calc(100vh - 68px);
      padding: 20px;
      background-color: #f5f7fa;
    }
  }
}
</style>