package com.navafashions.repository;

import com.navafashions.model.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ReportRepository extends JpaRepository<Supplier, Integer> {


    @Query(value = "SELECT  new Supplier(s.suppliername,s.arreasamount) FROM Supplier s")
    List<Supplier>supplierArreasList();

   @Query(value="SELECT  year(sp.paiddate),monthname(sp.paiddate)  ,sum(paidamount) FROM navafashions.supplierpayment as sp where sp.paiddate between ?1 and ?2 group by month(sp.paiddate )",nativeQuery = true)
    List monthlyExpenses(String sdate, String enddate);

    @Query(value="SELECT  year(sp.paiddate),monthname(sp.paiddate),week(sp.paiddate)  ,sum(paidamount) FROM navafashions.supplierpayment as sp where sp.paiddate between ?1 and ?2 group by week(sp.paiddate )",nativeQuery = true)
    List weeklyExpenses(String sdate, String enddate);

    @Query(value="SELECT  year(ci.paiddatetime),monthname(ci.paiddatetime)  ,sum(lastprice) FROM navafashions.customerinvoice  as ci where ci.paiddatetime between ?1 and ?2 group by month(ci.paiddatetime)",nativeQuery = true)
    List monthlyIncome(String sdate, String enddate);

    @Query(value="SELECT year(ci.paiddatetime),monthname(ci.paiddatetime),week(ci.paiddatetime)  ,sum(lastprice) FROM navafashions.customerinvoice  as ci where ci.paiddatetime between ?1 and ?2 group by week(ci.paiddatetime); )",nativeQuery = true)
    List weeklyIncome(String sdate, String enddate);

    @Query(value="SELECT s.suppliername,sp.billno,sp.paidamount,sp.chequedate,sp.chequeno FROM navafashions.supplierpayment as sp ,  navafashions.supplier as s where\n" +
            "sp.supplier_id = s.id and \n" +
            "sp.chequedate >= current_date() and sp.chequedate <= (current_date() + interval 3 day) order by sp.chequedate )",nativeQuery = true)
    List nearchequeno();

    @Query(value="SELECT i.itemname,sum(phi.qty) FROM navafashions.porder_has_item as phi ,navafashions.porder as po,navafashions.item as i where\n" +
            "po.id=phi.porder_id and phi.item_id=i.id and po.addeddate  between ?1 and ?2 group by week(po.addeddate ) group by i.id)",nativeQuery = true)
    List porderqty(String sdate, String enddate);





}
