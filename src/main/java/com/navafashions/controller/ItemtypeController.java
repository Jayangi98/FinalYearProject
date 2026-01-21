package com.navafashions.controller;


import com.navafashions.model.Itemtype;

import com.navafashions.repository.ItemtypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/itemtype")
public class ItemtypeController {


        @Autowired
        private ItemtypeRepository dao;

        @GetMapping(value = "/list", produces = "application/json")
        public List<Itemtype> itemtypeList() {
            return dao.findAll();
        }


           //get mapping for itemtype list by given category id
            @GetMapping(value = "/listbycategory", params = {"categoryid"} ,produces = "application/json")
            public List<Itemtype> itemtypeListBycategory(@RequestParam("categoryid") int categoryid){
                return dao.listByCategory(categoryid);
            }



}
