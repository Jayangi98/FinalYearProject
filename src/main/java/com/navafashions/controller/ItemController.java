package com.navafashions.controller;


import com.navafashions.model.*;
import com.navafashions.repository.ItemRepository;
import com.navafashions.repository.ItemstatusRepository;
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
@RequestMapping(value = "/item")
public class ItemController {

    @Autowired
    private UserService userService;//define variable

    @Autowired
    private PrevilageController previlagecontroller;

    //active instance
    @Autowired
    private ItemRepository dao;

    @Autowired
    private ItemstatusRepository daostatus;

    //get next Item Code
    @GetMapping(value = "/nextnumber", produces = "application/json")
    public Item nextNumber() {

        String nextnumber = dao.getNextNumber();
        Item nextitem = new Item(nextnumber);

        return nextitem ;
    }



    //get mapping for item list
    @GetMapping(value = "/list" ,produces = "application/json")
    public List<Item>  itemList(){

        return dao.list();
    }

    //get mapping for item list
    @GetMapping(value = "/listbysupplier",params = {"supplierid"},produces = "application/json")
    public List<Item>  itemListBySupplier(@RequestParam("supplierid")int supplierid){

        return dao.listBySupplier(supplierid);
    }

    //get item by  itemname
    @GetMapping(value = "/byitemname", params = {"itemname"} , produces = "application/json")
    public Item itemByItemname(@RequestParam("itemname") String itemname){
        return dao.findByItemname(itemname);
    }







    //get request mapping for get item Page Request given params
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Item> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "ITEM");
        //check user null
        if (user != null && priv != null && priv.get("select")) {

            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }

    //get Requset mapping for Get customer page request given params with search value
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Item> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "ITEM");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext,PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;
    }

    //post mapping for insert item object
    @PostMapping
    public String insert(@RequestBody Item item) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "ITEM");
        //check user null
        if (user != null && priv != null && priv.get("add")) {
            Item itembycode = dao.findByItemcode(item.getItemcode());
            if(itembycode != null){
                return "Error Validation : Item Code Alreday Ext!";
            }

            try {
                dao.save(item);
                return "0";

            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error Saving : You Have No Previlage..";


    }


    //PUT mapping for update DB item object
    @PutMapping
    public String update(@RequestBody Item item) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module previlage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "ITEM");
        //check user null
        if (user != null && priv != null && priv.get("update")) {
            try {
                dao.save(item);
                return "0";

            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error updating : You Have No Previlage..";

    }

    @DeleteMapping
    public String delete(@RequestBody Item item) {

        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "ITEM");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {
            try {
                item.setItemstatus_id(daostatus.getById(3));
                dao.save(item);
                return "0";

            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error Deleting : You Have No Previlage..";

    }
}
