package com.navafashions.controller;

import com.navafashions.model.Quotationstatus;
import com.navafashions.repository.QuotationstatusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/quotationstatus")
public class QuotationstatusController {

   @Autowired
    public QuotationstatusRepository dao;

   // get mapping service for quotqtion status list[quotationstatus/list]
    @GetMapping(value = "/list" , produces = "application/json")
    public List<Quotationstatus>  quotationstatusList(){
         return dao.findAll();
    }
}
