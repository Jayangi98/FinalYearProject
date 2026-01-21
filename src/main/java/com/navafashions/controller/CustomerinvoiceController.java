package com.navafashions.controller;

import com.navafashions.model.*;
import com.navafashions.repository.*;
import com.navafashions.service.SMSService;
import com.navafashions.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import javax.transaction.Transactional;
import java.math.BigDecimal;
import java.util.HashMap;

@RestController
@RequestMapping(value = "/customerinvoice")
public class CustomerinvoiceController {

    @Autowired
    private CustomerinvoiceRepository dao;

    @Autowired
    private CustomerRepository daoCus;

    @Autowired
    private CustomerstatusRepository daoCusStatus;

    @Autowired
    private SMSService smsService;


    @Autowired
    private LoyalpointRepository daoLP;

    @Autowired
    private CustomerinvoicestatusRepository daoStatus;

   @Autowired
    private IteminventoryRepository daoInventory;

     @Autowired
     private ItemRepository daoItem;

   @Autowired
   private InventorystatusRepository daoIStatus;



    @Autowired
    private UserService userService;//define variable

    @Autowired
    private PrevilageController previlagecontroller;
    /*
    //get mappimg for supplier list(id  ,)

    @GetMapping(value = "/list", produces = "application/json")
    public List<Corder> corderList(){
        return dao.list();
    }*/

    @GetMapping(value = "/nextnumber", produces = "application/json")
    public Customerinvoice nextNumber() {

        String nextnumber = dao.getNextNumber();
        Customerinvoice nextcustomerinvoice = new Customerinvoice(nextnumber);

        return nextcustomerinvoice;
    }


    //get Requset mapping for Get customer page request given params [/supplier/findall?page=0&size=3]
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Customerinvoice> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CUSTOMERINVOICE");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;


    }

    //get Requset mapping for Get customer page request given params with search value [/supplier/findall?page=0&size=1searchtext=]
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Customerinvoice> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CINVOICE");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext, PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }

    @Transactional
    @PostMapping
    public String insert(@RequestBody Customerinvoice customerinvoice) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CUSTOMERINVOICE");
        //check user null
        if (user != null && priv != null && priv.get("add")) {

        try {

            for (CInvoiceHasItem shi : customerinvoice.getCustomerinvoiceHasItemList())
                shi.setCustomerinvoice_id(customerinvoice);


            dao.save(customerinvoice);

          /*  SMS sms = new SMS();
            sms.setTo("+94711883015");
            String message = "Discount for this invoice...!" + customerinvoice.getDiscountratio();
            sms.setMessage(message);
            smsService.send(sms);*/

            if(customerinvoice.getCustomer_id() != null){
                //
                Customer invoicecus = daoCus.getById(customerinvoice.getCustomer_id().getId());
                BigDecimal cusInvTotaAmount = customerinvoice.getTotalamount();
                BigDecimal cusPoint = invoicecus.getPoint();
                Loyalpoint cusextPointtype = daoLP.getByCustomerPoint(cusPoint);

                invoicecus.setPoint(cusPoint.add(cusInvTotaAmount.multiply(cusextPointtype.getPointaddratio().divide(BigDecimal.valueOf(100)))));

                Long cusInvCount = dao.getCountByCustomer(invoicecus.getId());
                if(cusInvCount >= 5){
                    invoicecus.setCustomerstatus_id(daoCusStatus.getById(2));
                }else  invoicecus.setCustomerstatus_id(daoCusStatus.getById(1));

                daoCus.save(invoicecus);


            }


         // update Item Inventory down

            for(CInvoiceHasItem chi : customerinvoice.getCustomerinvoiceHasItemList()){

                Item invoiceitem = daoItem.getById(chi.getItem_id().getId());
                Iteminventory invoiceiteminventory = daoInventory.getByItem(invoiceitem.getId());
                if(invoiceiteminventory != null ){
                    //down qty
                    invoiceiteminventory.setAvaqty(invoiceiteminventory.getAvaqty() - chi.getQty());
                    if(invoiceitem.getRop() != null){
                        if(invoiceiteminventory.getAvaqty() > invoiceitem.getRop()){
                            invoiceiteminventory.setInventorystatus_id(daoIStatus.getById(1));
                        }else {
                            if(invoiceiteminventory.getAvaqty() <= invoiceitem.getRop() && invoiceiteminventory.getAvaqty() > 0){
                                invoiceiteminventory.setInventorystatus_id(daoIStatus.getById(3));
                            }else {
                                if(invoiceiteminventory.getAvaqty() == 0){
                                    invoiceiteminventory.setInventorystatus_id(daoIStatus.getById(2));
                                }
                            }
                        }


                    }else {
                        if(invoiceiteminventory.getAvaqty() > 0 ){
                            invoiceiteminventory.setInventorystatus_id(daoIStatus.getById(1));
                        }else {
                            invoiceiteminventory.setInventorystatus_id(daoIStatus.getById(2));
                        }
                    }

                }

            }


            return "0";

        } catch (Exception ex) {


            return "Error-Insert  : " + ex.getMessage();
        }


    }else

            return "Error Saving : You Have No Previlage..";


    }




    @DeleteMapping
    public String delete(@RequestBody Customerinvoice customerinvoice) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "CUSTOMERINVOICE");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {

        try {
            customerinvoice.setCistatus_id(daoStatus.getById(2));

            for (CInvoiceHasItem shi : customerinvoice.getCustomerinvoiceHasItemList())
                shi.setCustomerinvoice_id(customerinvoice);


            dao.save(customerinvoice);
            return "0";

        } catch (Exception ex) {

            return "Error-Deleting  : " + ex.getMessage();
        }


    }else

            return "Error Deleting : You Have No Previlage..";

    }


}

