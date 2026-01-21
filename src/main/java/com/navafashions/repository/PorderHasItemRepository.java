package com.navafashions.repository;


import com.navafashions.model.PorderHasItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PorderHasItemRepository extends JpaRepository<PorderHasItem, Integer> {

    @Query("select phi from PorderHasItem phi where phi.porder_id.id=:porderid and phi.item_id.id=:itemid")
    PorderHasItem byPorderItem(@Param("porderid")Integer porderid, @Param("itemid")Integer itemid);
}
