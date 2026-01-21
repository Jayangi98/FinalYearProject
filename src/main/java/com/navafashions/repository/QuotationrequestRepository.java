package com.navafashions.repository;

import com.navafashions.model.Quotationrequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface QuotationrequestRepository extends JpaRepository<Quotationrequest,Integer> {

    //search query
    @Query("select qr from Quotationrequest qr where qr.qrcode like concat('%',:searchtext,'%') or " +

            "trim(qr.requireddate) like concat('%',:searchtext,'%') or  trim(qr.addeddate) like concat('%',:searchtext,'%')  or " +
            "qr.quotationrequeststatus_id.name like concat('%',:searchtext,'%') or qr.supplier_id.suppliername like concat('%',:searchtext,'%') ")

    Page<Quotationrequest> findAll(@Param("searchtext") String searchtext, Pageable of);

   //Query for get quotation request id,qrcode ,suppliername
    @Query("select new Quotationrequest (qr.id,qr.qrcode, qr.supplier_id) from Quotationrequest qr where qr.quotationrequeststatus_id.id=1")
    List<Quotationrequest> list();

    //get next number
    @Query (value = "SELECT concat('QR',lpad(substring(max(qr.qrcode),3)+1,7,'0')) from navafashions.quotationrequest as qr;",nativeQuery = true)
    String getNextNumber();

    @Query("select  new Quotationrequest (qr.id ,qr.qrcode,qr.supplier_id) from  Quotationrequest qr  where qr.supplier_id.id=:supplierid")
    List<Quotationrequest> listBySupplier(@Param("supplierid")Integer supplierid);
}