package com.navafashions.controller;


import com.navafashions.model.Quotationrequest;
import com.navafashions.model.User;
import com.navafashions.repository.QuotationrequeststatusRepository;
import com.navafashions.repository.QuotationrequestRepository;
import com.navafashions.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;

@RestController
@RequestMapping(value = "/quotationrequest")
public class QuotationrequestController {

    @Autowired
    private UserService userService;//define variable
    //active instance
    @Autowired
    private QuotationrequestRepository dao;

    @Autowired
    private QuotationrequeststatusRepository daostatus;

    @Autowired
    private PrevilageController previlagecontroller;

    //get mappimg for quotation request  list(id  , qrcode )
    @GetMapping(value = "/list", produces = "application/json")
    public List<Quotationrequest>  quotationrequestList(){
        return dao.list();
    }

    //get mapping for Quotation Request list by given supplier id
    @GetMapping(value = "/listbysupplier", params = {"supplierid"} ,produces = "application/json")
    public List<Quotationrequest> quotationrequestLisBySupplier(@RequestParam("supplierid") Integer supplierid) {
        return dao.listBySupplier(supplierid);


    }

   @GetMapping(value = "/nextnumber", produces = "application/json")
    public Quotationrequest nextNumber() {

        String nextnumber = dao.getNextNumber();
        Quotationrequest nextquotationrequest = new Quotationrequest(nextnumber);

        return nextquotationrequest;
    }

    //get Requset mapping for Get quotationrequest page request given params
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Quotationrequest> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "QUOTATIONREQUEST");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return  null;


    }

    //get Requset mapping for Get quotationrequest page request given params with search value
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Quotationrequest> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "QUOTATIONREQUEST");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext,PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }


    //post mapping for insert customer object
    @PostMapping
    public String insert(@RequestBody Quotationrequest quotationrequest) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "QUOTATIONREQUEST");
        //check user null
        if (user != null && priv != null && priv.get("add")) {

            try {
                dao.save(quotationrequest);
                return "0";

            } catch (Exception ex) {
                return "Save Not Completed.." + ex.getMessage();
            }
        } else

            return "Error Saving : You Have No Previlage..";


    }


    //put mapping for update DBQuotation Request object
    @PutMapping
    public String update(@RequestBody Quotationrequest quotationrequest) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "QUOTATIONREQUEST");
        //check user null
        if (user != null && priv != null && priv.get("update")) {

            try {
                dao.save(quotationrequest);
                return "0";
            } catch (Exception ex) {
                return "update not Completed.." + ex.getMessage();
            }
        } else

            return "Error updating : You Have No Previlage..";

    }

    //Delete mapping for insert customer object
    @DeleteMapping
    public String delete(@RequestBody Quotationrequest quotationrequest) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "QUOTATIONREQUEST");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {


            try {
                quotationrequest.setQuotationrequeststatus_id(daostatus.getById(4));;
                dao.save(quotationrequest);
                return "0";
            } catch (Exception ex) {
                return "Delete not Completed.." + ex.getMessage();
            }
        } else

            return "Error Deleting : You Have No Previlage..";


    }
}