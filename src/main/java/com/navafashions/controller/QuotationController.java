package com.navafashions.controller;


import com.navafashions.model.*;
import com.navafashions.repository.*;
import com.navafashions.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import javax.transaction.Transactional;
import java.util.HashMap;
import java.util.List;


@RestController
@RequestMapping(value = "/quotation")
public class QuotationController {

    @Autowired
    private UserService userService;//define variable

    @Autowired
    private PrevilageController previlagecontroller;

    //active instance
    @Autowired
    private QuotationRepository dao;

    @Autowired
    private QuotationstatusRepository daostatus;


    @Autowired
    private  QuotationrequestRepository daoquotationrequest;

    @Autowired
    private  QuotationrequeststatusRepository   daoquotationrequeststatus;




    //get next quotation Code
    @GetMapping(value = "/nextnumber", produces = "application/json")
    public Quotation nextNumber() {

        String nextnumber = dao.getNextNumber();
        Quotation nextquotation = new Quotation(nextnumber);

        return nextquotation ;
    }


    //get mapping for get Quotation list
    @GetMapping(value = "/list" , produces = "application/json")
    public List<Quotation>quotationList(){
        return dao.list();
    }

    @GetMapping(value = "/listbysupplier", params = {"supplierid"} ,produces = "application/json")
    public List<Quotation> quotationLisBySupplier(@RequestParam("supplierid") Integer supplierid) {
        return dao.listBySupplier(supplierid);
    }







        //get request mapping for get Quotation Page Request given params
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Quotation> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "QUOTATION");
        //check user null
        if (user != null && priv != null && priv.get("select")) {

            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }

    //get Requset mapping for Get customer page request given params with search value
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Quotation> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "QUOTATION");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext, PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;
    }





    //post mapping for insert item object
    @Transactional
    @PostMapping
    public String insert(@RequestBody Quotation quotation) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "QUOTATION");
        //check user null
        if (user != null && priv != null && priv.get("add")) {

            try {
                for(QuotationHasItem qhi: quotation.getQuotationHasItemList()){

                    qhi.setQuotation_id(quotation);
                }
                dao.save(quotation);
                //when quotation get quotation request status changes

                Quotationrequest quotationrequestquotation = daoquotationrequest.getById(quotation.getQuotationrequest_id().getId());
                quotationrequestquotation.setQuotationrequeststatus_id((daoquotationrequeststatus.getById(2)));

                daoquotationrequest.save(quotationrequestquotation);


                return "0";

            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error Saving : You Have No Previlage..";


    }


    //PUT mapping for update DB Quotation object
    @PutMapping
    public String update(@RequestBody Quotation quotation) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module previlage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "QUOTATION");
        //check user null
        if (user != null && priv != null && priv.get("update")) {
            try {
                for(QuotationHasItem qhi: quotation.getQuotationHasItemList()){

                    qhi.setQuotation_id(quotation);
                }
                dao.save(quotation);
                return "0";

            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error updating : You Have No Previlage..";

    }



    @DeleteMapping
    public String delete(@RequestBody Quotation quotation) {

        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "QUOTATION");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {
            try {

                quotation.setQuotationstatus_id(daostatus.getById(3));


                for(QuotationHasItem qhi: quotation.getQuotationHasItemList()){

                    qhi.setQuotation_id(quotation);
                }
                dao.save(quotation);
                return "0";


            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error Deleting : You Have No Previlage..";

    }
}
