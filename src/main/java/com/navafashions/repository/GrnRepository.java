package com.navafashions.repository;

import com.navafashions.model.Grn;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface GrnRepository extends JpaRepository<Grn,Integer> {

    @Query("select g from Grn g where g.grncode like concat('%',:searchtext,'%') or   " +
            "trim(g.receiveddate) like concat('%',:searchtext,'%') or trim(g.netamount ) like concat('%',:searchtext,'%') or " +
            "g.supplier_id.suppliername like concat('%',:searchtext,'%') or trim(g.totalamount ) like concat('%',:searchtext,'%') or " +
            "g.porder_id.pordercode like concat('%',:searchtext,'%') or g.grnstatus_id.name like concat('%',:searchtext,'%')  or "+
            "g.supplierreturn_id.supplierreturncode like concat('%',:searchtext,'%') " )
    Page<Grn> findAll(@Param("searchtext") String searchtext, Pageable of);

    //Query for get next number
    @Query(value = "SELECT concat( 'G', lpad( substring(max(g.grncode) ,2)+ 1 , 9, '0')) FROM navafashions.grn as g;", nativeQuery = true)
    String getNextNumber();


    //Query for get grn with id ,grn code
    @Query("select new Grn (g.id,g.grncode)from Grn g where g.grnstatus_id.id=1")
    List<Grn> list();

    @Query("select count(g.id) from Grn g where g.supplier_id.id=:supid group by g.supplier_id.id")
    int getGrnCountBySupplier(@Param("supid") Integer supid);
}
