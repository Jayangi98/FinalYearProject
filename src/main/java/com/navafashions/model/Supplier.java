package com.navafashions.model;


import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table( name = "supplier")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Supplier {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id ;


    @Column(name = "regno")
    @Basic(optional = false)
    private String regno ;

    @Column(name = "suppliername")
    @Basic(optional = false)
    private String suppliername ;

    @Column(name = "brn")
    @Basic(optional = true)
    private String brn ;

    @Column(name = "contactno")
    @Basic(optional = false)
    private String contactno ;

    @Column(name = "email")
    @Basic(optional = false)
    private String email ;

    @Column(name = "address")
    @Basic(optional = false)
    private String address;

    @Column(name = "cpname")
    @Basic(optional = false)
    private String cpname ;

    @Column(name = "cpmobile")
    @Basic(optional = false)
    private String cpmobile ;

    @Column(name = "addeddate")
    @Basic(optional = false)
    private LocalDate addeddate;

     @Column(name = "description")
     @Basic(optional = true)
     private String description;

     @Column(name = "bankname")
     @Basic(optional = true)
     private String bankname ;

     @Column(name = "bankaccno")
     @Basic(optional = true)
     private String bankaccno ;

     @Column(name = "bankaccname")
     @Basic(optional = true)
     private String bankaccname ;

     @Column(name = "bankbranchname")
     @Basic(optional = true)
     private String bankbranchname ;

     @Column(name = "creditlimit")
     @Basic(optional = true)
     private BigDecimal creditlimit ;

     @Column(name = "arreasamount")
     @Basic(optional = true)
     private BigDecimal arreasamount ;

    @JoinColumn(name = "supplierstatus_id " , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Supplierstatus supplierstatus_id;

    @JoinColumn(name = "employee_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Employee employee_id ;

    @OneToMany( cascade = CascadeType.ALL , mappedBy = "supplier_id" , fetch = FetchType.LAZY , orphanRemoval = true)
    private List<SupplierHasCategory> supplierHasCategoryList;

    //constructor
    public Supplier(String regno) {
        this.regno = regno;
    }

    //constructor function(id , regno ,suppliername)
    public Supplier(Integer id,String regno,String suppliername ,BigDecimal creditlimit ,BigDecimal arreasamount){
        this.id=id;
        this.regno=regno;
        this.suppliername=suppliername;
        this.creditlimit= creditlimit;
        this.arreasamount=arreasamount;
    }

    public Supplier(String suppliername ,BigDecimal arreasamount){

        this.suppliername=suppliername;
        this.arreasamount=arreasamount;
    }
}

