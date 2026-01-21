package com.navafashions.repository;


import com.navafashions.model.Item;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ItemRepository extends JpaRepository<Item ,Integer> {

    @Query("select i from Item i where i.itemname like concat('%',:searchtext,'%') or " +
            "i.itemcode like concat('%',:searchtext,'%') or i.brand_id.name like concat('%',:searchtext,'%') or " +
            "i.category_id.name like concat('%',:searchtext,'%') or  i.itemsize_id.name like concat('%',:searchtext,'%') or " +
            "i.itemtype_id.name like concat('%',:searchtext,'%') or trim(i.saleprice) like concat('%',:searchtext,'%') or "  +
            "i.itemstatus_id.name like concat('%',:searchtext,'%')  " )
    Page<Item> findAll(@Param("searchtext") String searchtext, Pageable of);



    @Query("select new Item (i.id ,i.itemcode,i.itemname,i.rop,i.roq,i.saleprice,i.discountratio) from Item i where i.itemstatus_id.id=1 ")
    List<Item> list();

    //get next number
    @Query (value = "SELECT concat('I', lpad(substring(max(i.itemcode),2)+1 ,9,'0')) from navafashions.item as i;",nativeQuery = true)
    String getNextNumber();

    @Query("select i from Item i where i.itemcode=:itemcode")
    Item findByItemcode(@Param("itemcode") String itemcode);

    @Query("select new Item (i.id ,i.itemcode,i.itemname) from Item i where i.category_id.id in(select su.category_id.id from SupplierHasCategory su where su.supplier_id.id=:supplierid)")
    List<Item> listBySupplier(@Param("supplierid") Integer supplierid);

    @Query("select i from Item i where i.itemname=:itemname")
    Item findByItemname(@Param("itemname") String itemname);


}
