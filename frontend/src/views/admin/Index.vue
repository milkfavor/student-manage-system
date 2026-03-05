<template>
  <el-container style="height: 100vh;">
    <el-header style="text-align: right; font-size: 12px">
      <el-dropdown>
        <i class="el-icon-setting" style="margin-right: 15px"></i>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item>退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
      <span>管理员</span>
    </el-header>
    <el-container>
      <el-aside width="200px" style="background-color: #eef1f6">
        <el-menu default-active="1" class="el-menu-vertical-demo">
          <el-submenu index="1">
            <template slot="title">
              <i class="el-icon-user"></i>
              <span>用户管理</span>
            </template>
            <el-menu-item index="1-1">用户列表</el-menu-item>
            <el-menu-item index="1-2">添加用户</el-menu-item>
          </el-submenu>
          <el-submenu index="2">
            <template slot="title">
              <i class="el-icon-s-data"></i>
              <span>学生管理</span>
            </template>
            <el-menu-item index="2-1">学生信息</el-menu-item>
            <el-menu-item index="2-2">成绩管理</el-menu-item>
          </el-submenu>
          <el-menu-item index="3">
            <i class="el-icon-message"></i>
            <span slot="title">公告管理</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-main style="background-color: #fff">
        <h2>管理员控制台</h2>
        <el-card>
          <div class="admin-desc">
            <p>1. 可管理所有用户的角色和权限</p>
            <p>2. 可批量导入/导出学生信息</p>
            <p>3. 可发布系统公告</p>
          </div>
        </el-card>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
export default {
  name: 'AdminIndex'
}
</script>

<style scoped>
.admin-desc {
  line-height: 2;
  font-size: 14px;
}
</style>