package com.navafashions.controller;

import com.navafashions.model.Grnstatus;
import com.navafashions.repository.GrnstatusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/grnstatus")
public class GrnstatusController {

   @Autowired
    public GrnstatusRepository dao;



   // get mapping service for grn status list[grnstatus/list]
    @GetMapping(value = "/list" , produces = "application/json")
    public List<Grnstatus> grnstatusList(){return dao.findAll();
    }
}
