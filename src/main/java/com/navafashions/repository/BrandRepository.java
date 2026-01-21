package com.navafashions.repository;

import com.navafashions.model.Brand;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BrandRepository  extends JpaRepository<Brand, Integer> {


    @Query("select b from Brand b where b.id in (select bc.brand_id.id from BrandHasCategory bc where bc.category_id.id =:categoryid)")
    List<Brand> listByCategory(@Param("categoryid") Integer categoryid);
}
