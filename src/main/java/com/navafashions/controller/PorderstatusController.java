package com.navafashions.controller;

import com.navafashions.model.Porderstatus;
import com.navafashions.repository.PorderstatusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/porderstatus")
public class PorderstatusController {

   @Autowired
    public PorderstatusRepository dao;



   // get mapping service for quotqtion status list[quotationstatus/list]
    @GetMapping(value = "/list" , produces = "application/json")
    public List<Porderstatus> porderstatusList(){
         return dao.findAll();
    }
}
