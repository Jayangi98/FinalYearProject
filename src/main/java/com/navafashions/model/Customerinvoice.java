package com.navafashions.model;


import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table( name = "customerinvoice")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Customerinvoice {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id ;


    @Column(name = "invoiceno")
    @Basic(optional = false)
    private String invoiceno ;

    @Column(name = "cname")
    @Basic(optional = true)
    private String cname ;

    @Column(name = "cmobile")
    @Basic(optional = true)
    private String cmobile ;


    @Column(name = "totalamount")
    @Basic(optional = false)
    private BigDecimal totalamount ;


     @Column(name = "discountratio")
     @Basic(optional = false)
     private BigDecimal discountratio ;

     @Column(name = "lastprice")
     @Basic(optional = false)
     private BigDecimal lastprice ;

    @Column(name = "paidamount")
    @Basic(optional = false)
    private BigDecimal paidamount ;

    @Column(name = "balanceamount")
    @Basic(optional = false)
    private BigDecimal balanceamount ;

    @Column(name = "paiddatetime")
    @Basic(optional = false)
    private LocalDateTime paiddatetime;


    @Column(name = "description")
    @Basic(optional = true)
    private String description;

    @JoinColumn(name = "customer_id" , referencedColumnName = "id")
    @ManyToOne(optional = true , fetch = FetchType.EAGER)
    private Customer customer_id;

    @JoinColumn(name = "corder_id" , referencedColumnName = "id")
    @ManyToOne(optional = true , fetch = FetchType.EAGER)
    private Corder corder_id;

    @JoinColumn(name = "citype_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Customerinvoicetype citype_id ;

    @JoinColumn(name = "cpaymenttype_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Cpaymenttype cpaymenttype_id ;

    @JoinColumn(name = "cistatus_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Customerinvoicestatus cistatus_id ;

    @JoinColumn(name = "employee_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Employee employee_id ;

    @OneToMany( cascade = CascadeType.ALL , mappedBy = "customerinvoice_id" , fetch = FetchType.LAZY , orphanRemoval = true)
    private List<CInvoiceHasItem> customerinvoiceHasItemList;

    ///constructor to nextnumber
    public Customerinvoice(String invoiceno) {
        this.invoiceno=invoiceno;
    }


    public Customerinvoice(BigDecimal lastprice) {
        this.lastprice=lastprice;
    }





}

