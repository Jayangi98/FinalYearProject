package com.navafashions.repository;

import com.navafashions.model.Supplierpayment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface SupplierPaymentRepository extends JpaRepository<Supplierpayment,Integer> {


    @Query("select sp from Supplierpayment sp where sp.billno like concat('%',:searchtext,'%') or " +
            "trim(sp.grnamount )like concat('%',:searchtext,'%') or trim(sp.totalamount)  like concat('%',:searchtext,'%') or " +
            "trim(sp.paidamount)  like concat('%',:searchtext,'%') or trim(sp.balanceamount)  like concat('%',:searchtext,'%')  or " +
            "trim(sp.paiddate) like concat('%',:searchtext,'%') or  sp.supplier_id.suppliername like concat('%',:searchtext,'%')  or " +
            "sp.grn_id.grncode like concat('%',:searchtext,'%') or  sp.paymethod_id.name like concat('%',:searchtext,'%')  or " +
            "sp.paymentstatus_id.name like concat('%',:searchtext,'%')  ")

    Page<Supplierpayment> findAll(@Param("searchtext") String searchtext, Pageable of);

    //get next number
  // @Query (value = "SELECT concat('C', lpad(substring(max(c.regno),2)+1 ,9,'0')) fromnavafahions.customer as c;",nativeQuery = true)
 //  String getNextNumber();
 }