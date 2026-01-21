package com.navafashions.controller;

import com.navafashions.model.Customerstatus;
import com.navafashions.repository.CustomerstatusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(value = "/customerstatus")
public class CustomerstatusController {

    @Autowired
    private CustomerstatusRepository dao;



    @GetMapping(value = "/list",produces = "application/json")
    public List<Customerstatus> customerstatuseList() {return dao.findAll();}



}
