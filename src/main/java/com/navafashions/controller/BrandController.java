package com.navafashions.controller;

import com.navafashions.model.Brand;
import com.navafashions.repository.BrandRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
@RestController
@RequestMapping(value = "/brand")
public class BrandController {


        @Autowired
        private BrandRepository dao;

           @GetMapping(value = "/list", produces = "application/json")
           public List<Brand> brandList(){
               return dao.findAll();
           }




            //get mapping for brand list by given category id
            @GetMapping(value = "/listbycategory", params = {"categoryid"} ,produces = "application/json")
            public List<Brand> brandListByCatogery(@RequestParam("categoryid") int categoryid){
                return dao.listByCategory(categoryid);
    }
}
