package com.navafashions.controller;

import com.navafashions.model.Customerinvoicestatus;
import com.navafashions.repository.CustomerinvoicestatusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/cistatus")
public class CustomerinvoicestatusController {

   @Autowired
    public CustomerinvoicestatusRepository dao;

   // [/Corderstatus/list]
    @GetMapping(value = "/list" , produces = "application/json")
    public List<Customerinvoicestatus>  customerinvoicestatusList(){
         return dao.findAll();
    }
}
