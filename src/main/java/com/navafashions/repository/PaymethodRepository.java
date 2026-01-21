package com.navafashions.repository;


import com.navafashions.model.Paymethod;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymethodRepository extends JpaRepository<Paymethod, Integer> {
}
