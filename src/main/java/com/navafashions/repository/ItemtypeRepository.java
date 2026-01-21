package com.navafashions.repository;

import com.navafashions.model.Itemtype;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ItemtypeRepository extends JpaRepository<Itemtype, Integer> {

    @Query("select it from Itemtype it where it.id in (select itc.itemtype_id.id from ItemtypeHasCategory itc where itc.category_id.id =:categoryid)")
    List<Itemtype> listByCategory(int categoryid);
}
