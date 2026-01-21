package com.navafashions.controller;

import com.navafashions.model.Category;
import com.navafashions.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/category")
public class CategoryController {


        @Autowired
        private CategoryRepository dao;

        @GetMapping(value = "/list", produces = "application/json")
        public List<Category> categoryList(){
            return dao.findAll();}



            }
