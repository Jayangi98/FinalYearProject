package com.navafashions.controller;


import com.navafashions.model.*;
import com.navafashions.repository.SupplierreturnRepository;
import com.navafashions.repository.SupplierreturnstatusRepository;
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
@RequestMapping(value = "/supplierreturn")
public class SupplierreturnController {

    @Autowired
    private UserService userService;//define variable

    @Autowired
    private PrevilageController previlagecontroller;

    //active instance
    @Autowired
    private SupplierreturnRepository dao;

    @Autowired
    private SupplierreturnstatusRepository daostatus;

    //get next SR Code
    @GetMapping(value = "/nextnumber", produces = "application/json")
    public SupplierReturn nextNumber() {

        String nextnumber = dao.getNextNumber();
        SupplierReturn nextsupplierreturn = new SupplierReturn(nextnumber);

        return nextsupplierreturn ;
    }

    //get mappimg for supplierreturn list(id  , srcode e)
    @GetMapping(value = "/list", produces = "application/json")
    public List<SupplierReturn> supplierReturnList(){
        return dao.list();
    }



    //get request mapping for get Porder Page Request given params
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<SupplierReturn> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPLIERRETURN");
        //check user null
        if (user != null && priv != null && priv.get("select")) {

            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }

    //get Requset mapping for Get Supplier Return page request given params with search value
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<SupplierReturn> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPLIERRETURN");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext, PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;
    }




    //post mapping for insert supplier return object
    @PostMapping
    public String insert(@RequestBody SupplierReturn supplierreturn) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPLIERRETURN");
        //check user null
        if (user != null && priv != null && priv.get("add")) {

            try {
                for(SupplierreturnHasItem srhi : supplierreturn.getSupplierreturnHasItemList()) {
                    srhi.setSupplierreturn_id(supplierreturn);
                }
               //save both form
                dao.save(supplierreturn);
                return "0";

            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error Saving : You Have No Previlage..";


    }


    //PUT mapping for update DB Quotation object
    @PutMapping
    public String update(@RequestBody SupplierReturn supplierreturn) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module previlage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPLIERRETURN");
        //check user null
        if (user != null && priv != null && priv.get("update")) {
            try {
                for(SupplierreturnHasItem srhi : supplierreturn.getSupplierreturnHasItemList()){
                    srhi.setSupplierreturn_id(supplierreturn);}

                dao.save(supplierreturn);


                return "0";

            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error updating : You Have No Previlage..";

    }



    @DeleteMapping
    public String delete(@RequestBody SupplierReturn supplierreturn) {

        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPLIERRETURN");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {
            try {
                supplierreturn.setSupplierreturnstatus_id(daostatus.getById(3));


                for(SupplierreturnHasItem srhi : supplierreturn.getSupplierreturnHasItemList()){
                    srhi.setSupplierreturn_id(supplierreturn);}


                dao.save(supplierreturn);
                return "0";


            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error Deleting : You Have No Previlage..";

    }
}
