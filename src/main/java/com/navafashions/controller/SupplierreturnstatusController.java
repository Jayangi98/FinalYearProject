package com.navafashions.controller;

import com.navafashions.model.Supplierreturnstatus;
import com.navafashions.repository.SupplierreturnstatusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/supplierreturnstatus")
public class SupplierreturnstatusController {

   @Autowired
    public SupplierreturnstatusRepository dao;



   // get mapping service forsupplier status list[suplierreturnstatus/list]
    @GetMapping(value = "/list" , produces = "application/json")
    public List<Supplierreturnstatus>supplierreturnstatusList()  {
         return dao.findAll();
    }
}
