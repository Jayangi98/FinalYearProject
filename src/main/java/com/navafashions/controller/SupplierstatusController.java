package com.navafashions.controller;

import com.navafashions.model.Supplierstatus;
import com.navafashions.repository.SupplierstatusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/supplierstatus")
public class SupplierstatusController {

   @Autowired
    public SupplierstatusRepository dao;

   // [/supplierstatus/list]
    @GetMapping(value = "/list" , produces = "application/json")
    public List<Supplierstatus> supplierstatusList(){
         return dao.findAll();
    }
}
