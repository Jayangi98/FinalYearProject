package com.navafashions.controller;


import com.navafashions.model.*;

import com.navafashions.repository.*;
import com.navafashions.service.EmailService;
import com.navafashions.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;


@RestController
@RequestMapping(value = "/porder")
public class PorderController {

    @Autowired
    private UserService userService;//define variable

    @Autowired
    private PrevilageController previlagecontroller;

    @Autowired
    private EmailService emailService;


    //active instance
    @Autowired
    private PorderRepository dao;

    @Autowired
    private PorderstatusRepository daostatus;

    @Autowired
    private SupplierRepository daosupplier;

    @Autowired
    private SupplierstatusRepository daosupplierstatus;



    @GetMapping(value = "/nextpordercode", produces = "application/json")
    public Porder nextPOrderCode() {

        String lastpocode = dao.getLastPCode();

        //Porder nextpordercode = new Porder(nextpordercode);
        String nextpocode = "";
       // System.out.println(lastpocode);
        LocalDate currentdate = LocalDate.now();
       // System.out.println(currentdate);
        if (lastpocode != ""){
           // System.out.println(lastpocode.substring(1,5));
            //System.out.println(currentdate.toString().substring(0,4));
            String lastpocodeyear = lastpocode.substring(1,5);
           // System.out.println(lastpocodeyear);
            String currentdateyear = String.valueOf(currentdate.getYear());
            //
            //System.out.println(currentdateyear);
            if(lastpocodeyear.equals(currentdateyear)){
               // System.out.println(lastpocode.substring(5)+1);
                //System.out.println(Integer.valueOf(lastpocode.substring(5))+1);
               // System.out.println(String.format("%05d",Integer.valueOf(lastpocode.substring(5))+1));
               // System.out.println("P"+currentdateyear+String.format("%05d",Integer.valueOf(lastpocode.substring(5))+1));
                nextpocode = "P"+currentdateyear+String.format("%05d",Integer.valueOf(lastpocode.substring(5))+1);

            }else {
               // System.out.println("P"+currentdate.toString().substring(0,4)+"00001");
                nextpocode= "P"+currentdate.toString().substring(0,4)+"00001";
            }
        }else {
           // System.out.println("P" + currentdate.toString().substring(0,4) + "00001");
            nextpocode = "P"+currentdate.toString().substring(0,4)+"00001";

        }


        Porder nextpordercode = new Porder(nextpocode);
        return nextpordercode;

    }


    //get mappimg for porder list(id  , id ,p code)
    @GetMapping(value = "/list", produces = "application/json")
    public List<Porder> porderList(){
        return dao.list();
    }

    @GetMapping(value = "/listbysupplier", params = {"supplierid"} ,produces = "application/json")
    public List<Porder> porderListBySupplier(@RequestParam("supplierid") Integer supplierid) {
        return dao.listBySupplier(supplierid);
    }

    //get request mapping for get Porder Page Request given params
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Porder> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "PORDER");
        //check user null
        if (user != null && priv != null && priv.get("select")) {

            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }

    //get Requset mapping for Get porder page request given params with search value
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Porder> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "PORDER");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext, PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;
    }




    //post mapping for insert item object

    @PostMapping
    public String insert(@RequestBody Porder porder) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "PORDER");
        //check user null
        if (user != null && priv != null && priv.get("add")) {

            try {
                StringBuffer message = new StringBuffer("NO \t\t" + "Item Name \t\t\t\t\t" + "Quantity \n");
                int i = 1;
                //Set  ignore purchaseorder_id in inneritem
                for(PorderHasItem phi : porder.getPorderHasItemList()){
                    phi.setPorder_id(porder);

                    message.append(i).append("\t\t")
                            .append(phi.getItem_id().getItemname()).append("\t\t\t")
                            .append(phi.getQty())
                            .append("\n");
                    i++;

                }
                dao.save(porder);
                System.out.println(message);

                emailService.sendMail(porder.getSupplier_id().getEmail(),"Please send the item accourdingto following purchase order","purchase order code : " +porder.getPordercode()+"\n Model Details :\n\n" + message + "\n\n Thank You \n\nNava Fashion Badarawela");

                return "0";

            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error Saving : You Have No Previlage..";


    }


    //PUT mapping for update DB Quotation object
    @PutMapping
    public String update(@RequestBody Porder porder) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module previlage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "PORDER");
        //check user null
        if (user != null && priv != null && priv.get("update")) {
            try {
                for(PorderHasItem phi : porder.getPorderHasItemList()){

                    phi.setPorder_id(porder);
                }
                dao.save(porder);
                return "0";

            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error updating : You Have No Previlage..";

    }



    @DeleteMapping
    public String delete(@RequestBody Porder porder) {

        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "PORDER");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {
            try {

                porder.setPorderstatus_id(daostatus.getById(5));


                for(PorderHasItem phi : porder.getPorderHasItemList()){

                    phi.setPorder_id(porder);
                }
                dao.save(porder);
                return "0";


            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error Deleting : You Have No Previlage..";

    }
}
