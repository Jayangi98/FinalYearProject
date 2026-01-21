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
@Table( name = "corder")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Corder {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id ;


    @Column(name = "cordercode")
    @Basic(optional = false)
    private String cordercode ;

    @Column(name = "requireddate")
    @Basic(optional = false)
    private LocalDate requireddate;

    @Column(name = "totalamount")
    @Basic(optional = false)
    private BigDecimal totalamount ;


     @Column(name = "discountratio")
     @Basic(optional = false)
     private BigDecimal discountratio ;

     @Column(name = "netamount")
     @Basic(optional = false)
     private BigDecimal netamount ;

    @Column(name = "addeddate")
    @Basic(optional = false)
    private LocalDate addeddate;


    @Column(name = "description")
    @Basic(optional = true)
    private String description;

    @JoinColumn(name = "customer_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Customer customer_id;

    @JoinColumn(name = "corderstatus_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Corderstatus corderstatus_id ;

    @JoinColumn(name = "employee_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Employee employee_id ;

    @OneToMany( cascade = CascadeType.ALL , mappedBy = "corder_id" , fetch = FetchType.LAZY , orphanRemoval = true)
    private List<CorderHasItem> corderHasItemList;

    //constructor to nextnumber
    public Corder(String cordercode) {
        this.cordercode=cordercode;
    }


    //constructor
    public Corder(Integer id,String cordercode) {
        this.id=id;
        this.cordercode =cordercode;
    }



}

