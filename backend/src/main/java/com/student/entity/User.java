package com.student.entity;

import lombok.Data;
import java.util.Date;

@Data
public class User {
    private Integer id;
    private String username;
    private String password;
    private String role; // admin/teacher/student
    private Date createTime;
}