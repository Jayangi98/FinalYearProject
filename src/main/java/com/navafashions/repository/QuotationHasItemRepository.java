package com.navafashions.repository;


import com.navafashions.model.QuotationHasItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface QuotationHasItemRepository extends JpaRepository<QuotationHasItem, Integer> {

    @Query("select qhi from QuotationHasItem qhi where qhi.quotation_id.id=:quotationid and qhi.item_id.id=:itemid")
    QuotationHasItem byQuotationItem(@Param("quotationid")Integer quotationid, @Param("itemid")Integer itemid);
}
