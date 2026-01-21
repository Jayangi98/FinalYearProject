package com.navafashions.controller;
import com.navafashions.model.Supplier;
import com.navafashions.model.SupplierHasCategory;
import com.navafashions.model.User;
import com.navafashions.repository.SupplierRepository;
import com.navafashions.repository.SupplierstatusRepository;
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
import java.util.List;

@RestController
@RequestMapping(value = "/supplier")
public class SupplierController {

    @Autowired
    private SupplierRepository dao;

    @Autowired
    private SupplierstatusRepository daoStatus;

    @Autowired
    private UserService userService;//define variable

    @Autowired
    private PrevilageController previlagecontroller;
    //get mappimg for supplier list(id  , regno ,supplier name)

    @GetMapping(value = "/list", produces = "application/json")
    public List<Supplier> supplierList(){
        return dao.list();
    }
    //get mapping from get next supplier reg number
    @GetMapping(value = "/nextnumber", produces = "application/json")
    public Supplier nextNumber() {

        String nextnumber = dao.getNextNumber();
        Supplier nextsupplier = new Supplier(nextnumber);

        return nextsupplier;
    }

    //get supplier by  Cp Mobile
    @GetMapping(value = "/bycpmobile", params = {"cpmobile"} , produces = "application/json")
    public Supplier supplierByCpmobile(@RequestParam("cpmobile") String cpmobile){
        return dao.findByCpmobile(cpmobile);
    }


    //get supplier by  email
    @GetMapping(value = "/byemail", params = {"email"} , produces = "application/json")
    public Supplier supplierByEmail(@RequestParam("email") String email){
        return dao.findByEmail(email);
    }

    //get contact no by supplier
    @GetMapping(value = "/bycontactno", params = {"contactno"} , produces = "application/json")
    public Supplier supplierByContactno(@RequestParam("contactno") String contactno){
        return dao.findByContactno(contactno);
    }




    //get Requset mapping for Get customer page request given params [/supplier/findall?page=0&size=3]
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Supplier> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPPLIER");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;


    }

    //get Requset mapping for Get customer page request given params with search value [/supplier/findall?page=0&size=1searchtext=]
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Supplier> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPPLIER");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext, PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }

    @PostMapping
    public String insert(@RequestBody Supplier supplier) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPPLIER");
        //check user null
        if (user != null && priv != null && priv.get("add")) {

        try {



            for (SupplierHasCategory shi : supplier.getSupplierHasCategoryList())
                shi.setSupplier_id(supplier);

            if(supplier.getCreditlimit() == null)
                supplier.setCreditlimit(BigDecimal.valueOf(0.00));

            supplier.setArreasamount(BigDecimal.valueOf(0.00));

            dao.save(supplier);
            return "0";

        } catch (Exception ex) {


            return "Error-Insert  : " + ex.getMessage();
        }


    }else

            return "Error Saving : You Have No Previlage..";


    }

    @PutMapping
    public String update(@RequestBody Supplier supplier) {

        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module previlage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPPLIER");
        //check user null
        if (user != null && priv != null && priv.get("update")) {


        try {


            for (SupplierHasCategory shi : supplier.getSupplierHasCategoryList())
                shi.setSupplier_id(supplier);
            dao.save(supplier);
            return "0";

        } catch (Exception ex) {


            return "Error-Updating  : " + ex.getMessage();
        }


    } else

            return "Error updating : You Have No Previlage..";

    }



    @DeleteMapping
    public String delete(@RequestBody Supplier supplier) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "SUPPLIER");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {

        try {
            supplier.setSupplierstatus_id(daoStatus.getById(3));

            for (SupplierHasCategory shi : supplier.getSupplierHasCategoryList())
                shi.setSupplier_id(supplier);
            dao.save(supplier);
            return "0";

        } catch (Exception ex) {

            return "Error-Deleting  : " + ex.getMessage();
        }


    }else

            return "Error Deleting : You Have No Previlage..";

    }


}

