package com.navafashions.controller;

import com.navafashions.model.QuotationHasItem;
import com.navafashions.repository.QuotationHasItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(value = "/quotationhasitem")
public class QuotationHasItemController {

   @Autowired
    public QuotationHasItemRepository dao;

   // get mapping service for quotqtion status list[quotationstatus/list]
    @GetMapping(value = "/byquotationitem",params = {"quotationid" , "itemid"}, produces = "application/json")
    public QuotationHasItem  quotationHasItem(@RequestParam("quotationid")int quotationid, @RequestParam("itemid")int itemid){
        return dao.byQuotationItem(quotationid,itemid);
    }
}
