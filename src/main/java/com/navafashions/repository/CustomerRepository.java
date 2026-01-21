package com.navafashions.repository;

import com.navafashions.model.Customer;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CustomerRepository extends JpaRepository<Customer ,Integer> {


    @Query("select c from Customer c where c.fname like concat('%',:searchtext,'%') or " +
            "c.regno like concat('%',:searchtext,'%') or c.nic like concat('%',:searchtext,'%') or " +
            "c.lname like concat('%',:searchtext,'%') or  c.mobileno like concat('%',:searchtext,'%')  or " +
            "c.email like concat('%',:searchtext,'%') or  c.address like concat('%',:searchtext,'%')  or " +
            "c.customerstatus_id.name like concat('%',:searchtext,'%') ")

    Page<Customer> findAll(@Param("searchtext") String searchtext, Pageable of);

    //get next number
   @Query (value = "SELECT concat('C', lpad(substring(max(c.regno),2)+1 ,9,'0')) from navafashions.customer as c;",nativeQuery = true)
   String getNextNumber();

    //Quert for get quotation list
    @Query("select new Customer (c.id ,c.regno, c.fname, c.mobileno, c.point )from Customer c where c.customerstatus_id.id=1 or  c.customerstatus_id.id=2")
    List<Customer> list();
}