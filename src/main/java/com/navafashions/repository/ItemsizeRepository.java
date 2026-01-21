package com.navafashions.repository;


import com.navafashions.model.Itemsize;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ItemsizeRepository extends JpaRepository<Itemsize, Integer> {

    @Query("select z from Itemsize z where z.id in (select cz.itemsize_id.id from CategoryHasItemsize cz where cz.category_id.id =:categoryid)")
    List<Itemsize> listByCategory(@Param("categoryid") Integer categoryid);
}
