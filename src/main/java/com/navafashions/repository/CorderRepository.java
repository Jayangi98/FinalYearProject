package com.navafashions.repository;

import com.navafashions.model.Corder;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface CorderRepository extends JpaRepository<Corder,Integer> {

    @Query("select co from Corder co where co.cordercode like concat('%',:searchtext,'%') or " +
            "trim(co.requireddate)  like concat('%',:searchtext,'%') or trim(co.totalamount)  like concat('%',:searchtext,'%') or " +
            "trim(co.discountratio)  like concat('%',:searchtext,'%') or  trim(co.netamount)  like concat('%',:searchtext,'%') or " +
            "co.customer_id.regno like concat('%',:searchtext,'%') or co.corderstatus_id.name like concat('%',:searchtext,'%')" )

    Page<Corder> findAll(String searchtext,  Pageable of);

    //Query for get next number
    @Query(value = "SELECT concat( 'CO',lpad(substring(max(co.cordercode),3)+1,7,'0')) FROM navafashions.corder as co;", nativeQuery = true)
    String getNextNumber();

   //Query for get customer invoice with id ,cordercode
    @Query("select new Corder (co.id,co.cordercode)from Corder co ")
    List<Corder> list();

 /*
    @Query("select s from Supplier s where s.cpmobile=:cpmobile")
    Supplier findByCpmobile(@Param("cpmobile") String cpmobile);*/
}
