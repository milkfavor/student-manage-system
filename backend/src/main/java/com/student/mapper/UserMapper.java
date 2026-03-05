package com.student.mapper;

import com.student.entity.User;
import org.apache.ibatis.annotations.Param;

public interface UserMapper {
    // 根据用户名和密码查询用户
    User selectByUsernameAndPassword(@Param("username") String username, @Param("password") String password);
    
    // 新增用户
    int insert(User user);
}