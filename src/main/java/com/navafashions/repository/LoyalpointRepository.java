package com.navafashions.repository;

import com.navafashions.model.Loyalpoint;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;

public interface LoyalpointRepository extends JpaRepository<Loyalpoint,Integer> {


    @Query("select lp from Loyalpoint lp where lp.loyaltytype  like concat('%',:searchtext,'%') or " +
            "trim(lp.sratio)  like concat('%',:searchtext,'%') or trim(lp.endrate)  like concat('%',:searchtext,'%') or " +
            "trim(lp.pointaddratio)  like concat('%',:searchtext,'%') or trim(lp.discountratio)  like concat('%',:searchtext,'%')   "

           )

    Page<Loyalpoint> findAll(@Param("searchtext") String searchtext, Pageable of);

    @Query("select lp from Loyalpoint lp where :cuspoint between lp.sratio and lp.endrate")
    Loyalpoint getByCustomerPoint(@Param("cuspoint") BigDecimal cuspoint);
}