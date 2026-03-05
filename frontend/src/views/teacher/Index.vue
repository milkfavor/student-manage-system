<template>
  <el-container style="height: 100vh;">
    <el-header style="text-align: right; font-size: 12px">
      <el-dropdown>
        <i class="el-icon-setting" style="margin-right: 15px"></i>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item>退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
      <span>教师</span>
    </el-header>
    <el-container>
      <el-aside width="200px" style="background-color: #eef1f6">
        <el-menu default-active="1" class="el-menu-vertical-demo">
          <el-menu-item index="1">
            <i class="el-icon-menu"></i>
            <span slot="title">课程管理</span>
          </el-menu-item>
          <el-menu-item index="2">
            <i class="el-icon-edit"></i>
            <span slot="title">成绩录入</span>
          </el-menu-item>
          <el-menu-item index="3">
            <i class="el-icon-chart"></i>
            <span slot="title">统计查看</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-main style="background-color: #fff">
        <h2>教师工作台</h2>
        <el-card>
          <div class="teacher-desc">
            <p>1. 可维护自己授课的课程信息</p>
            <p>2. 可录入/修改学生的课程成绩</p>
            <p>3. 可查看所教课程统计</p>
          </div>
        </el-card>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
export default {
  name: 'TeacherIndex'
}
</script>

<style scoped>
.teacher-desc {
  line-height: 2;
  font-size: 14px;
}
</style>