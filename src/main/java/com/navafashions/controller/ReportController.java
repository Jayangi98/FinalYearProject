package com.navafashions.controller;


import com.navafashions.repository.ReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(value = "/report")
public class ReportController {

    @Autowired
    private ReportRepository dao;

    @GetMapping(value = "/supplierarreas", produces = "application/json")
    public List supplierArreasList(){
        return dao.supplierArreasList();
    }

    //expenses report by given start date and end date[ /expensesreport?sdate=2021-12-16&enddate=2021-12-21&&type]

   @GetMapping(value = "/expensesreport", params = {"sdate","enddate","type"},produces = "application/json")
    public List expensesReport(@RequestParam("sdate")String sdate,@RequestParam("enddate")String enddate,@RequestParam("type")String type){
      if(type.equals("Weekly") ){
          return dao.weeklyExpenses(sdate,enddate);
      }
      if(type.equals("Monthly") ) {
          return dao.monthlyExpenses(sdate, enddate);
      }

      return null;
    }

    @GetMapping(value = "/incomereport", params = {"sdate","enddate","type"},produces = "application/json")
    public List incomeReport(@RequestParam("sdate")String sdate,@RequestParam("enddate")String enddate,@RequestParam("type")String type){
        if(type.equals("Weekly") ){
            return dao.weeklyIncome(sdate,enddate);
        }
        if(type.equals("Monthly") ) {
            return dao.monthlyIncome(sdate, enddate);
        }

        return null;
    }


    @GetMapping(value = "/nearchequeno", produces = "application/json")
    public List getNearChequeNo(){
        return dao.nearchequeno();
    }

    @GetMapping(value = "/porderqty", produces = "application/json")
    public List getPorderQty(@RequestParam("sdate")String sdate,@RequestParam("enddate")String enddate){
        return dao.porderqty(sdate,enddate);
    }






}
