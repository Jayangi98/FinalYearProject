package com.navafashions.repository;

import com.navafashions.model.Quotation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface QuotationRepository extends JpaRepository<Quotation,Integer> {

    @Query("select q from Quotation q where trim(q.quotationcode )like concat('%',:searchtext,'%') or " +
            "trim(q.receiveddate) like concat('%',:searchtext,'%') or trim(q.validfrom) like concat('%',:searchtext,'%') or " +
            "trim(q.validto) like concat('%',:searchtext,'%') or  trim(q.addeddate) like concat('%',:searchtext,'%') or " +
            "q.quotationrequest_id.qrcode like concat('%',:searchtext,'%') or q.quotationstatus_id.name like concat('%',:searchtext,'%') " )
    Page<Quotation> findAll(@Param("searchtext") String searchtext, Pageable of);

    //Query for get next number
    @Query(value = "SELECT concat( 'Q' , lpad( substring(max(q.quotationcode) ,2)+ 1 , 7, '0')) FROM navafashions.quotation as q;", nativeQuery = true)
    String getNextNumber();

    //Quert for get quotation list
    @Query("select new Quotation (q.id ,q.quotationcode )from Quotation q where q.quotationstatus_id.id=1 ")
    List<Quotation> list();

    @Query("select  new Quotation (q.id ,q.quotationcode)from  Quotation q  where q.quotationrequest_id.supplier_id.id=:supplierid")
    List<Quotation> listBySupplier(@Param("supplierid")Integer supplierid);





}
