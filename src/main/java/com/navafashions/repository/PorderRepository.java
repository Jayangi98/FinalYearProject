package com.navafashions.repository;

import com.navafashions.model.Porder;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PorderRepository extends JpaRepository<Porder,Integer> {

    @Query("select p from Porder p where p.pordercode like concat('%',:searchtext,'%') or " +
            "trim(p.requireddate) like concat('%',:searchtext,'%') or trim(p.totalamount ) like concat('%',:searchtext,'%') or " +
            "p.supplier_id.suppliername like concat('%',:searchtext,'%') or  trim(p.addeddate) like concat('%',:searchtext,'%') or " +
            "p.quotation_id.quotationcode like concat('%',:searchtext,'%') or p.porderstatus_id .name like concat('%',:searchtext,'%') " )
    Page<Porder> findAll(@Param("searchtext") String searchtext, Pageable of);

    //Query for get next number
    @Query(value = "SELECT max(p.pordercode) FROM Porder p")
    String getLastPCode();


    //Query for get porder with id ,pcode
    @Query("select new Porder (p.id,p.pordercode)from Porder p")
    List<Porder> list();

    @Query("select  new Porder (p.id ,p.pordercode)from  Porder p  where p.supplier_id.id=:supplierid")
    List<Porder> listBySupplier(@Param("supplierid")Integer supplierid);
}
