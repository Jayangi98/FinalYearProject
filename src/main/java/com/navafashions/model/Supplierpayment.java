package com.navafashions.model;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.math.BigDecimal;
import java.util.Date;

@Entity
@Table( name = "supplierpayment")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Supplierpayment {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id ;


    @Column(name = "billno")
    @Basic(optional = false)
    private String billno ;

    @Column(name = "grnamount")
    @Basic(optional = false)
    private BigDecimal grnamount ;

    @Column(name = "totalamount")
    @Basic(optional = true)
    private BigDecimal totalamount ;

    @Column(name = "paidamount")
    @Basic(optional = false)
    private BigDecimal paidamount ;

    @Column(name = "balanceamount")
    @Basic(optional = false)
    private BigDecimal balanceamount ;

     @Column(name = "chequeno")
     @Basic(optional = true)
     private String chequeno ;

     @Column(name = "chequedate")
     @Basic(optional = true)
     private Date chequedate ;

     @Column(name = "bankaccname")
     @Basic(optional = true)
     private String bankaccname ;

     @Column(name = "banckbranchname")
     @Basic(optional = true)
     private String banckbranchname ;

     @Column(name = "paiddate")
     @Basic(optional = true)
     private Date paiddate ;

    @Column(name = "description")
    @Basic(optional = true)
    private String description;


    @JoinColumn(name = "supplier_id " , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Supplier supplier_id;

    @JoinColumn(name = "grn_id" , referencedColumnName = "id")
    @ManyToOne(optional = true , fetch = FetchType.EAGER)
    private Grn grn_id;

    @JoinColumn(name = "paymethod_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Paymethod paymethod_id;

    @JoinColumn(name = "paymentstatus_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Paymentstatus paymentstatus_id ;




    @JoinColumn(name = "employee_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Employee employee_id ;

   /* //constructor to nextnumber
    public Supplierpayment(String itemcode) {
        this.itemcode=itemcode;
    }*/

    public Supplierpayment(String billno ,Supplier supplier_id,BigDecimal paidamount,BigDecimal balanceamount){

        this.billno=billno;
        this.supplier_id =supplier_id;
        this.paidamount = paidamount;
        this.balanceamount=balanceamount;


    }








}

