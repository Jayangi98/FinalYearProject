package com.navafashions.controller;

import com.navafashions.model.PorderHasItem;
import com.navafashions.repository.PorderHasItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(value = "/porderhasitem")
public class PorderHasItemController {

   @Autowired
    public PorderHasItemRepository dao;

   // get mapping service for quotqtion status list[quotationstatus/list]
    @GetMapping(value = "/byporderitem",params = {"porderid" , "itemid"}, produces = "application/json")
    public PorderHasItem porderHasItem(@RequestParam("porderid")int porderid, @RequestParam("itemid")int itemid){
        return dao.byPorderItem(porderid,itemid);
    }
}
