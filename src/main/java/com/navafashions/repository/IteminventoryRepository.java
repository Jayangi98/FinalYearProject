package com.navafashions.repository;

import com.navafashions.model.Iteminventory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface IteminventoryRepository extends JpaRepository<Iteminventory,Integer> {

    //search query
    @Query("select ii from Iteminventory ii where trim(ii.avaqty) like concat('%',:searchtext,'%') or " +

            "trim(ii.totalqty) like concat('%',:searchtext,'%') or  trim(ii.returnqty) like concat('%',:searchtext,'%')  or " +
            "ii.item_id.itemname like concat('%',:searchtext,'%') or ii.inventorystatus_id.name like concat('%',:searchtext,'%') ")
    Page<Iteminventory> findAll(@Param("searchtext") String searchtext, Pageable of);

    // Query for get itemInventory object for given item
    @Query("select ii from Iteminventory ii where ii.item_id.id=:itemid")
    Iteminventory getByItem(@Param("itemid") Integer itemid);

    //Query for get quotation request id,qrcode ,suppliername
    //@Query("select new Quotationrequest (qr.id,qr.qrcode) from Quotationrequest qr")
   // List<Quotationrequest> list();

    //get next number
  /* @Query (value = "SELECT concat('C', lpad(substring(max(c.regno),2)+1 ,9,'0')) from seratextile.customer as c;",nativeQuery = true)
   String getNextNumber();*/
 }