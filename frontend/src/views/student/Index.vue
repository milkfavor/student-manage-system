<template>
  <el-container style="height: 100vh;">
    <el-header style="text-align: right; font-size: 12px">
      <el-dropdown>
        <i class="el-icon-setting" style="margin-right: 15px"></i>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item>退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
      <span>学生</span>
    </el-header>
    <el-container>
      <el-aside width="200px" style="background-color: #eef1f6">
        <el-menu default-active="1" class="el-menu-vertical-demo">
          <el-menu-item index="1">
            <i class="el-icon-user-solid"></i>
            <span slot="title">个人信息</span>
          </el-menu-item>
          <el-menu-item index="2">
            <i class="el-icon-calendar"></i>
            <span slot="title">我的课程</span>
          </el-menu-item>
          <el-menu-item index="3">
            <i class="el-icon-s-data"></i>
            <span slot="title">我的成绩</span>
          </el-menu-item>
          <el-menu-item index="4">
            <i class="el-icon-message-solid"></i>
            <span slot="title">系统公告</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-main style="background-color: #fff">
        <h2>学生中心</h2>
        <el-card>
          <div class="student-desc">
            <p>1. 可查看和修改个人基本信息</p>
            <p>2. 可查询已选课程和上课安排</p>
            <p>3. 可查询课程成绩和学分情况</p>
          </div>
        </el-card>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
export default {
  name: 'StudentIndex'
}
</script>

<style scoped>
.student-desc {
  line-height: 2;
  font-size: 14px;
}
</style>