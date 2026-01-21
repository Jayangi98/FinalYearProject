package com.navafashions.controller;


import com.navafashions.model.Supplierpayment;
import com.navafashions.model.User;
import com.navafashions.repository.PaymentstatusRepository;
import com.navafashions.repository.SupplierPaymentRepository;
import com.navafashions.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;

@RestController
@RequestMapping(value = "/supplierpayment")
public class SupplierpaymentController {

    @Autowired
    private UserService userService;//define variable
    //active instance
    @Autowired
    private SupplierPaymentRepository dao;

    @Autowired
    private PaymentstatusRepository daostatus;

    @Autowired
    private PrevilageController previlagecontroller;


  /*  @GetMapping(value = "/nextnumber", produces = "application/json")
    public Customer nextNumber() {

        String nextnumber = dao.getNextNumber();
        Customer nextcustomer = new Customer(nextnumber);

        return nextcustomer;
    }*/

    //get Requset mapping for Get Supplier Payment page request given params
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Supplierpayment> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPPLIERPAYMENT");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return  null;


    }

    //get Requset mapping for Get Supplier Payment page request given params with search value
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Supplierpayment> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPPLIERPAYMENT");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext,PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }


    //post mapping for insert Supplier Payment object
    @PostMapping
    public String insert(@RequestBody Supplierpayment supplierpayment) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPPLIERPAYMENT");
        //check user null
        if (user != null && priv != null && priv.get("add")) {

            try {
                dao.save(supplierpayment);
                return "0";

            } catch (Exception ex) {
                return "Save Not Completed.." + ex.getMessage();
            }
        } else

            return "Error Saving : You Have No Previlage..";


    }


    //put mapping for update DB Supplier Payment object
    @PutMapping
    public String update(@RequestBody Supplierpayment supplierpayment) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPPLIERPAYMENT");
        //check user null
        if (user != null && priv != null && priv.get("update")) {

            try {
                dao.save(supplierpayment);
                return "0";
            } catch (Exception ex) {
                return "update not Completed.." + ex.getMessage();
            }
        } else

            return "Error updating : You Have No Previlage..";

    }

    //Delete mapping for insert customer object
    @DeleteMapping
    public String delete(@RequestBody Supplierpayment supplierpayment) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPPLIERPAYMENT");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {


            try {
                supplierpayment.setPaymentstatus_id(daostatus.getById(4));
                dao.save(supplierpayment);
                return "0";
            } catch (Exception ex) {
                return "Delete not Completed.." + ex.getMessage();
            }
        } else

            return "Error Deleting : You Have No Previlage..";


    }
}