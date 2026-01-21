package com.navafashions.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDate;


    @Entity
    @Table(name = "customer")
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonInclude(JsonInclude.Include.NON_NULL)
    public class Customer implements Serializable {


        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        @Basic(optional = false)
        @Column(name = "id")
        private Integer id;

        @Column(name = "regno")
        @Basic(optional = false)
        private String regno;

        @Column(name = "fname")
        @Basic(optional = false)
        private String fname;

        @Column(name = "lname")
        @Basic(optional = false)
        private String lname;

        @Column(name = "nic",unique = true)
        @Basic(optional = false)
        private String nic;

        @Column(name = "description")
        @Basic(optional = true)
        private String description;

        @Column(name = "mobileno")
        @Basic(optional = false)
        private String mobileno;

        @Column(name = "secondno")
        @Basic(optional = true)
        private String secondno;

        @Column(name = "address")
        @Basic(optional = false)
        private String address;

        @Column(name = "email")
        @Basic(optional = false)
        private String email;

        @Column(name = "addeddate")
        @Basic(optional = false)
        private LocalDate addeddate;

        @Column(name = "point")
        @Basic(optional = true)
        private BigDecimal point;

        @JoinColumn(name = "customerstatus_id" , referencedColumnName = "id")
        @ManyToOne(optional = false , fetch = FetchType.EAGER)
        private Customerstatus customerstatus_id;


        @JoinColumn(name = "employee_id" , referencedColumnName = "id")
        @ManyToOne(optional = false , fetch = FetchType.EAGER)
        private Employee employee_id;

        //constructor
        public Customer(String regno) {
            this.regno = regno;
        }


        //constructor
        public Customer(Integer id,String regno , String fname, String mobileno , BigDecimal point ) {
            this.id=id;
            this.regno = regno;
            this.fname = fname;
            this.mobileno = mobileno;
            this.point = point;
        }


    }
