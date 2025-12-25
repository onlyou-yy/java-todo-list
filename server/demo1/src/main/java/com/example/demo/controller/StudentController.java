package com.example.demo.controller;

import com.example.demo.entity.User;
import com.example.demo.exception.BusinessException;
import com.example.demo.mappers.StudentMapper;
import jakarta.annotation.Resource;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Controller;
import org.springframework.web.ErrorResponseException;
import org.springframework.web.bind.annotation.*;

import java.sql.*;
import java.util.List;

@RestController("studentController")
@RequestMapping("/student")
@CrossOrigin(origins = "*")
public class StudentController {
    @Resource
    private StudentMapper studentMapper;

    @RequestMapping("/list")
    public List<User> selectAll(){
        return this.studentMapper.selectAll();
    }

    @GetMapping("/{id}")
    public User selectById(@PathVariable Integer id){
        return this.studentMapper.selectById(id);
    }

    @PostMapping("/add")
    public Integer addStudent(@RequestBody User user){
        if(user.getName() == null){
            throw new BusinessException("error");
        }
        return this.studentMapper.addStudent(user);
    }

    @DeleteMapping("/{id}")
    public Integer deleteStudent(@PathVariable Integer id){
        return this.studentMapper.deleteById(id);
    }

    @RequestMapping(value = "/update", method = RequestMethod.POST)
    public Integer updateStudent(@RequestBody User user){
        if(user.getId() == null){
            throw new BusinessException("没有id");
        }
        return this.studentMapper.updateStudent(user);
    }

    @RequestMapping("/jdbc")
    public User test(){
        String url = "jdbc:mysql://localhost:3306/test?characterEncoding=utf-8&useSSL=false&serverTimezone=GMT%2B8";
        String username = "learn";
        String password = "12345678";
        try {
            Connection connection = DriverManager.getConnection(url, username, password);
            String sql = "select * from student where id = ?";
            PreparedStatement statement = connection.prepareStatement(sql);
            statement.setObject(1,2);
            try (ResultSet rs = statement.executeQuery()) {
                User user = new User();
                while (rs.next()) {
                    Integer id = rs.getInt("id");
                    Integer age = rs.getInt("age");
                    String name = rs.getString("name");

                    user.setAge(age);
                    user.setName(name);
                    user.setId(id);
                }
                return user;
            }
        } catch (SQLException e) {
            throw new BusinessException(e);
        }

    }
}
