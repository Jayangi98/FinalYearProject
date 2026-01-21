package com.navafashions.controller;

import com.navafashions.model.*;
import com.navafashions.repository.CorderRepository;
import com.navafashions.repository.CorderstatusRepository;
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
@RequestMapping(value = "/corder")
public class CorderController {

    @Autowired
    private CorderRepository dao;

    @Autowired
    private CorderstatusRepository daoStatus;

    @Autowired
    private UserService userService;//define variable

    @Autowired
    private PrevilageController previlagecontroller;

    //get mappimg for supplier list(id  ,)

    @GetMapping(value = "/list", produces = "application/json")
    public List<Corder> corderList(){
        return dao.list();
    }
    //get mapping from get next supplier reg number
    @GetMapping(value = "/nextnumber", produces = "application/json")
    public Corder nextNumber() {

        String nextnumber = dao.getNextNumber();
        Corder nextcorder = new Corder(nextnumber);

        return nextcorder;
    }








    //get Requset mapping for Get customer page request given params [/supplier/findall?page=0&size=3]
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Corder> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CORDER");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;


    }

    //get Requset mapping for Get customer page request given params with search value [/supplier/findall?page=0&size=1searchtext=]
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Corder> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CORDER");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext, PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }

    @PostMapping
    public String insert(@RequestBody Corder corder) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CORDER");
        //check user null
        if (user != null && priv != null && priv.get("add")) {

        try {

            for (CorderHasItem shi : corder.getCorderHasItemList())
                shi.setCorder_id(corder);


            dao.save(corder);
            return "0";

        } catch (Exception ex) {


            return "Error-Insert  : " + ex.getMessage();
        }


    }else

            return "Error Saving : You Have No Previlage..";


    }

    @PutMapping
    public String update(@RequestBody Corder corder) {

        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module previlage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CORDER");
        //check user null
        if (user != null && priv != null && priv.get("update")) {


        try {


            for (CorderHasItem shi : corder.getCorderHasItemList())
                shi.setCorder_id(corder);


            dao.save(corder);
            return "0";

        } catch (Exception ex) {


            return "Error-Updating  : " + ex.getMessage();
        }


    } else

            return "Error updating : You Have No Previlage..";

    }



    @DeleteMapping
    public String delete(@RequestBody Corder corder) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CORDER");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {

        try {
            corder.setCorderstatus_id(daoStatus.getById(3));

            for (CorderHasItem shi : corder.getCorderHasItemList())
                shi.setCorder_id(corder);


            dao.save(corder);
            return "0";

        } catch (Exception ex) {

            return "Error-Deleting  : " + ex.getMessage();
        }


    }else

            return "Error Deleting : You Have No Previlage..";

    }


}

