package com.navafashions.controller;


import com.navafashions.model.Itemsize;

import com.navafashions.repository.ItemsizeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/itemsize")
public class ItemsizeController {


        @Autowired
        private ItemsizeRepository dao;

        @GetMapping(value = "/list", produces = "application/json")
        public List<Itemsize> itemsizeList(){
            return dao.findAll();}

            @GetMapping(value = "/listbycategory", params = {"categoryid"}, produces = "application/json")
            public List<Itemsize> itemsizeListByCategory(@RequestParam("categoryid") int categoryid ){
                return dao.listByCategory(categoryid);


            }
}
