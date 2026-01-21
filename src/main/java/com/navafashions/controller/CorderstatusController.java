package com.navafashions.controller;

import com.navafashions.model.Corderstatus;
import com.navafashions.repository.CorderstatusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/corderstatus")
public class CorderstatusController {

   @Autowired
    public CorderstatusRepository dao;

   // [/Corderstatus/list]
    @GetMapping(value = "/list" , produces = "application/json")
    public List<Corderstatus> corderstatusList(){
         return dao.findAll();
    }
}
