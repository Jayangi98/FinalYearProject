package com.navafashions.controller;


import com.navafashions.model.Iteminventory;
import com.navafashions.model.User;
import com.navafashions.repository.InventorystatusRepository;
import com.navafashions.repository.IteminventoryRepository;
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
@RequestMapping(value = "/iteminventory")
public class IteminventoryController {

    @Autowired
    private UserService userService;//define variable
    //active instance
    @Autowired
    private IteminventoryRepository dao;

    @Autowired
    private InventorystatusRepository daostatus;

    @Autowired
    private PrevilageController previlagecontroller;

/*    //get mappimg for iteminventory request  list(id  , qrcode )
    @GetMapping(value = "/list", produces = "application/json")
    public List<Quotationrequest>  quotationrequestList(){
        return dao.list();
    }*/




   /* @GetMapping(value = "/nextnumber", produces = "application/json")
    public Customer nextNumber() {

        String nextnumber = dao.getNextNumber();
        Customer nextcustomer = new Customer(nextnumber);

        return nextcustomer;
    }*/

    //get Requset mapping for Get quotationrequest page request given params
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Iteminventory> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "ITEMINVENTORY");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return  null;


    }

    //get Requset mapping for Get quotationrequest page request given params with search value
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Iteminventory> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "ITEMINVENTORY");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext,PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }


}