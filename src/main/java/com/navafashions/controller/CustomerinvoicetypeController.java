package com.navafashions.controller;


import com.navafashions.model.Customerinvoicetype;
import com.navafashions.repository.CustomerinvoicetypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/citype")
public class CustomerinvoicetypeController {


        @Autowired
        private CustomerinvoicetypeRepository dao;

        @GetMapping(value = "/list", produces = "application/json")
        public List<Customerinvoicetype> customerinvoicetypeList(){
            return dao.findAll();


    }
}
