package com.navafashions.repository;

import com.navafashions.model.SupplierReturn;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface SupplierreturnRepository extends JpaRepository<SupplierReturn,Integer> {

 @Query("select sr from SupplierReturn sr where sr.supplierreturncode like concat('%',:searchtext,'%') or " +
            "sr.supplier_id.suppliername like concat('%',:searchtext,'%') or trim(sr.totalamount ) like concat('%',:searchtext,'%') or " +
            " sr.supplierreturnstatus_id.name like concat('%',:searchtext,'%')  or  trim(sr.addeddate) like concat('%',:searchtext,'%') "
           )
    Page<SupplierReturn> findAll(@Param("searchtext") String searchtext, Pageable of);

    //Query for get next number
    @Query(value = "SELECT concat( 'SR' , lpad( substring(max(sr.supplierreturncode) ,2)+ 1 , 7, '0')) FROM navafashions.supplierreturn as sr;", nativeQuery = true)
    String getNextNumber();


    //Query for get Supplier return list
    @Query("select new SupplierReturn (sr.id ,sr.supplierreturncode)from SupplierReturn sr where sr.supplierreturnstatus_id.id=1 ")
    List<SupplierReturn> list();



}
