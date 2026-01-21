package com.navafashions.repository;
import com.navafashions.model.Supplier;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface SupplierRepository extends JpaRepository<Supplier,Integer> {

    @Query("select s from Supplier s where s.regno like concat('%',:searchtext,'%') or " +
            "s.suppliername like concat('%',:searchtext,'%') or s.contactno like concat('%',:searchtext,'%') or " +
            "s.cpname like concat('%',:searchtext,'%') or  s.cpmobile like concat('%',:searchtext,'%') or " +
            "s.supplierstatus_id.name like concat('%',:searchtext,'%') " )

    Page<Supplier> findAll(String searchtext,  Pageable of);

    //Query for get next number
    @Query(value = "SELECT concat( 'S', lpad( substring(max(s.regno) ,2)+ 1 , 7, '0')) FROM navafashions.supplier as s;", nativeQuery = true)
    String getNextNumber();

    //Query for get supplier with id ,regno , Supplier Name , Arreas Amount
    @Query("select new Supplier (s.id,s.regno,s.suppliername,s.creditlimit,s.arreasamount)from Supplier s where s.supplierstatus_id.id=1 or s.supplierstatus_id.id=2")
    List<Supplier> list();

    @Query("select s from Supplier s where s.contactno=:contactno")
    Supplier findByContactno(@Param("contactno") String contactno);

    @Query("select s from Supplier s where s.email=:email")
    Supplier findByEmail(@Param("email") String email);

    @Query("select s from Supplier s where s.cpmobile=:cpmobile")
    Supplier findByCpmobile(@Param("cpmobile") String cpmobile);
}
