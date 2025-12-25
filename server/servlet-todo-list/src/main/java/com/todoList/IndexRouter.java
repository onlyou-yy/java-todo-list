package com.todoList;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.io.PrintWriter;

@WebServlet(urlPatterns = "/")
public class IndexRouter extends HttpServlet {
    @Override
    public void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        resp.setContentType("text/html");
        String params = req.getParameter("name");
        StringBuilder sb = new StringBuilder();
        sb.append("<h1>");
        sb.append("hello ");
        sb.append(params);
        sb.append("</h1>");
        PrintWriter out = resp.getWriter();
        out.println(sb.toString());
        out.flush();
    }
}
