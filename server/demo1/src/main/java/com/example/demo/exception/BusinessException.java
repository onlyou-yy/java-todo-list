package com.example.demo.exception;

import java.sql.SQLException;

public class BusinessException extends RuntimeException{
    public BusinessException(String message){
        super(message);
    }

    public BusinessException(SQLException e){
        super(e);
    }
}
