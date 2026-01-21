package com.navafashions.controller;


import com.navafashions.model.Cpaymenttype;
import com.navafashions.repository.CpaymenttypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/cpaymenttype")
public class CpaymenttypeController {


        @Autowired
        private CpaymenttypeRepository dao;

        @GetMapping(value = "/list", produces = "application/json")
        public List<Cpaymenttype> cpaymenttypeList(){
            return dao.findAll();


    }
}
