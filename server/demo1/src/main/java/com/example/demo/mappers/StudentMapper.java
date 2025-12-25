package com.example.demo.mappers;

import com.example.demo.entity.User;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface StudentMapper {
    List<User> selectAll();
    User selectById(@Param("id") Integer id);
    Integer addStudent(@Param("user") User user);
    Integer deleteById(@Param("id") Integer id);
    Integer updateStudent(@Param("user") User user);
}
