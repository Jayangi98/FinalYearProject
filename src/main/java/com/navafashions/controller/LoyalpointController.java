package com.navafashions.controller;


import com.navafashions.model.Loyalpoint;
import com.navafashions.model.User;
import com.navafashions.repository.LoyalpointRepository;
import com.navafashions.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;

@RestController
@RequestMapping(value = "/loyaltypoint")
public class LoyalpointController {

    @Autowired
    private UserService userService;//define variable
    //active instance
    @Autowired
    private LoyalpointRepository dao;


    @Autowired
    private PrevilageController previlagecontroller;


    @GetMapping(value = "/bycuspoint",params = {"cuspoint"}, produces = "application/json")
    public Loyalpoint byCustomerPoint(@RequestParam("cuspoint")double cuspoint){
        return  dao.getByCustomerPoint(BigDecimal.valueOf(cuspoint));
    }




    //get Requset mapping for Get customer page request given params
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Loyalpoint> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "LOYALPOINT");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return  null;


    }

    //get Requset mapping for Get customer page request given params with search value
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Loyalpoint> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "LOYALPOINT");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext,PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }


    //post mapping for insert customer object
    @PostMapping
    public String insert(@RequestBody Loyalpoint loyaltypoint) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "LOYALPOINT");
        //check user null
        if (user != null && priv != null && priv.get("add")) {

            try {
                dao.save(loyaltypoint);
                return "0";

            } catch (Exception ex) {
                return "Save Not Completed.." + ex.getMessage();
            }
        } else

            return "Error Saving : You Have No Previlage..";


    }

  /*
    //put mapping for update DB customer object
    @PutMapping
    public String update(@RequestBody Customer customer) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CUSTOMER");
        //check user null
        if (user != null && priv != null && priv.get("update")) {

            try {
                dao.save(customer);
                return "0";
            } catch (Exception ex) {
                return "update not Completed.." + ex.getMessage();
            }
        } else

            return "Error updating : You Have No Previlage..";

    }

  //Delete mapping for insert customer object
    @DeleteMapping
    public String delete(@RequestBody Customer customer) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CUSTOMER");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {


            try {
                customer.setCustomerstatus_id(daostatus.getById(4));
                dao.save(customer);
                return "0";
            } catch (Exception ex) {
                return "Delete not Completed.." + ex.getMessage();
            }
        } else

            return "Error Deleting : You Have No Previlage..";


    }*/
}