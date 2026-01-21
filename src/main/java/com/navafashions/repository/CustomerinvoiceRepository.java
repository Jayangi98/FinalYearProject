package com.navafashions.repository;

import com.navafashions.model.Customerinvoice;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CustomerinvoiceRepository extends JpaRepository<Customerinvoice,Integer> {

    @Query("select ci from Customerinvoice ci where ci.invoiceno like concat('%',:searchtext,'%') or " +
            "trim(ci.citype_id.name)  like concat('%',:searchtext,'%') or trim(ci.totalamount)  like concat('%',:searchtext,'%') or " +
            "trim(ci.discountratio)  like concat('%',:searchtext,'%') or  trim(ci.lastprice)  like concat('%',:searchtext,'%') or " +
            "trim(ci.paidamount)  like concat('%',:searchtext,'%') or  trim(ci.balanceamount)  like concat('%',:searchtext,'%') or " +
            "trim(ci.paiddatetime)  like concat('%',:searchtext,'%') or  trim(ci.cmobile)  like concat('%',:searchtext,'%') or " +
            "ci.customer_id.regno like concat('%',:searchtext,'%') or ci.corder_id.cordercode like concat('%',:searchtext,'%') or "  +
            "ci.cpaymenttype_id.name like concat('%',:searchtext,'%') or ci.cistatus_id.name like concat('%',:searchtext,'%')" )

    Page<Customerinvoice> findAll(String searchtext,  Pageable of);

    //Query for get next number
    @Query(value = "SELECT concat('CI',lpad(substring(max(ci.invoiceno),2)+1,8,'0')) FROM navafashions.customerinvoice as ci;", nativeQuery = true)
   String getNextNumber();

    @Query("select count(ci.id) from Customerinvoice ci where ci.customer_id.id=:cusid group by ci.customer_id.id")
    Long getCountByCustomer(@Param("cusid") Integer cusid);

    /*//Query for get supplier with id ,regno , Supplier Name , Arreas Amount
    @Query("select new Corder (co.id,co.cordercode)from Supplier s ")
    List<Corder> list();


    @Query("select s from Supplier s where s.cpmobile=:cpmobile")
    Supplier findByCpmobile(@Param("cpmobile") String cpmobile);*/
}
