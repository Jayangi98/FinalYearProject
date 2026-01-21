package com.navafashions.controller;


import com.navafashions.model.Quotationrequeststatus;

import com.navafashions.repository.QuotationrequeststatusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/quotationrequeststatus")
public class QuotationrequeststatusController {

    @Autowired
    private QuotationrequeststatusRepository dao;



    @GetMapping(value = "/list",produces = "application/json")
    public List<Quotationrequeststatus> quotationrequeststatusList() {return dao.findAll();}



}
