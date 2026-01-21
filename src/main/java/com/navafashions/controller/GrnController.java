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
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;


@RestController
@RequestMapping(value = "/grn")
public class GrnController {

    @Autowired
    private UserService userService;//define variable

    @Autowired
    private PrevilageController previlagecontroller;

    //active instance
    @Autowired
    private GrnRepository dao;
    @Autowired
    private SupplierRepository daoSupplier;

    @Autowired
    private SupplierstatusRepository daoSupplierstatus;

    @Autowired
    private ItemRepository daoItem;

    @Autowired
    private IteminventoryRepository daoItemInventory;

    @Autowired
    private InventorystatusRepository daoItemInventoryStatus;

    @Autowired
    private GrnstatusRepository daostatus;

    //get next grncode
    @GetMapping(value = "/nextnumber", produces = "application/json")
    public Grn nextNumber() {

        String nextnumber = dao.getNextNumber();
        Grn nextgrn = new Grn(nextnumber);

        return nextgrn ;
    }


    //get mappimg for grn list(id  , grncode )
    @GetMapping(value = "/list", produces = "application/json")
    public List<Grn> grnList(){
        return dao.list();
    }




    //get request mapping for get grn  Page Request given params
    @GetMapping(value = "/findAll", params = {"page", "size"}, produces = "application/json")
    public Page<Grn> findAll(@RequestParam("page") int page, @RequestParam("size") int size) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "GRN");
        //check user null
        if (user != null && priv != null && priv.get("select")) {

            return dao.findAll(PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;

    }

    //get Requset mapping for Get grn page request given params with search value
    @GetMapping(value = "/findAll", params = {"page", "size", "searchtext"}, produces = "application/json")
    public Page<Grn> findAll(@RequestParam("page") int page, @RequestParam("size") int size, @RequestParam("searchtext") String searchtext) {

        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "GRN");
        //check user null
        if (user != null && priv != null && priv.get("select")) {
            return dao.findAll(searchtext, PageRequest.of(page, size, Sort.Direction.DESC, "id"));
        } else

            return null;
    }




    //post mapping for insert Grn object
    @Transactional
    @PostMapping
    public String insert(@RequestBody Grn grn) {
        //get securty context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "GRN");
        //check user null
        if (user != null && priv != null && priv.get("add")) {

            try {
                for(GrnHasItem ghi : grn.getGrnHasItemList()){
                    ghi.setGrn_id(grn);
                }

                dao.save(grn);

                for(GrnHasItem ghi : grn.getGrnHasItemList()){
                   //get Item object
                    Item recitem = daoItem.getById(ghi.getItem_id().getId());

                    Iteminventory recItemInventory = daoItemInventory.getByItem(recitem.getId());
                    if(recItemInventory != null){
                        recItemInventory.setAvaqty(recItemInventory.getAvaqty() + ghi.getTotalqty());
                        recItemInventory.setTotalqty(recItemInventory.getTotalqty() + ghi.getTotalqty());
                        if( recItemInventory.getAvaqty() > recitem.getRop())
                            recItemInventory.setInventorystatus_id(daoItemInventoryStatus.getById(1));
                        else
                            recItemInventory.setInventorystatus_id(daoItemInventoryStatus.getById(3));

                        daoItemInventory.save(recItemInventory);
                    }
                    else {
                        Iteminventory newItemInventory = new Iteminventory();
                        newItemInventory.setItem_id(recitem);
                        newItemInventory.setAvaqty(ghi.getTotalqty());
                        newItemInventory.setTotalqty(ghi.getTotalqty());
                        newItemInventory.setReturnqty(0);
                        newItemInventory.setInventorystatus_id(daoItemInventoryStatus.getById(1));
                        daoItemInventory.save(newItemInventory);
                    }

                    //
                    recitem.setPurchaserice(ghi.getPurchaseprice());
                    BigDecimal itemSalesprice =  recitem.getPurchaserice().add(recitem.getPurchaserice().multiply(recitem.getProfitratio().divide(BigDecimal.valueOf(100))));
                    recitem.setSaleprice(itemSalesprice);
                    daoItem.save(recitem);

                    //chnage supplier status
                    Supplier grnsupplier = daoSupplier.getById(grn.getSupplier_id().getId());
                    int grncount = dao.getGrnCountBySupplier(grnsupplier.getId());
                    if(grncount > 3){
                        grnsupplier.setSupplierstatus_id(daoSupplierstatus.getById(2));
                    }else {
                        grnsupplier.setSupplierstatus_id(daoSupplierstatus.getById(1));
                    }

                    for (SupplierHasCategory shi : grnsupplier.getSupplierHasCategoryList())
                        shi.setSupplier_id(grnsupplier);
                    daoSupplier.save(grnsupplier);
                }

                return "0";

            } catch (Exception ex) {
                return "Save Not Completed..." + ex.getMessage();
            }
        } else
            return "Error Saving : You Have No Previlage..";


    }


    //PUT mapping for update DB Grn object
    @PutMapping
    public String update(@RequestBody Grn grn) {
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module previlage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "GRN");
        //check user null
        if (user != null && priv != null && priv.get("update")) {
            try {
                for(GrnHasItem ghi : grn.getGrnHasItemList()){

                    ghi.setGrn_id(grn);
                }
                dao.save(grn);
                return "0";

            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error updating : You Have No Previlage..";

    }



    @DeleteMapping
    public String delete(@RequestBody Grn grn) {

        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //Get user module privilage
        HashMap<String, Boolean> priv = previlagecontroller.getPrivilages(user, "GRN");
        //check user null
        if (user != null && priv != null && priv.get("delete")) {
            try {

                grn.setGrnstatus_id(daostatus.getById(5));


                for(GrnHasItem ghi : grn.getGrnHasItemList()){

                    ghi.setGrn_id(grn);
                }
                dao.save(grn);
                return "0";


            } catch (Exception ex) {

                return "Save Not Completed..." + ex.getMessage();


            }
        } else

            return "Error Deleting : You Have No Previlage..";

    }
}
