package com.navafashions.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;


@Entity
@Table(name = "item")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Item {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id ;

    @Column(name = "itemcode")
    @Basic(optional = false)
    private String itemcode ;

    @Column(name = "itemname")
    @Basic(optional = false)
    private String itemname ;

    @Column(name = "purchaserice")
    @Basic(optional = true)
    private BigDecimal purchaserice ;

    @Column(name = "profitratio")
    @Basic(optional = false)
    private BigDecimal profitratio;

    @Column(name = "saleprice")
    @Basic(optional = false)
    private BigDecimal saleprice ;

    @Column(name = "discountratio")
    @Basic(optional = true)
    private BigDecimal discountratio ;

    @Column(name = "rop ")
    @Basic(optional = true)
    private Integer  rop ;

    @Column(name = " roq")
    @Basic(optional = true)
    private Integer  roq;

    @Column(name = "photo")
    private  byte[] photo;

    @Column(name = "addeddate")
    @Basic(optional = false)
    private LocalDate addeddate;

    @Column(name = "description")
    @Basic(optional = true)
    private String description ;


    @JoinColumn(name = "brand_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Brand  brand_id ;

     @JoinColumn(name = "itemtype_id" , referencedColumnName = "id")
     @ManyToOne(optional = false , fetch = FetchType.EAGER)
     private Itemtype itemtype_id ;

     @JoinColumn(name = " category_id " , referencedColumnName = "id")
     @ManyToOne(optional = false , fetch = FetchType.EAGER)
     private Category category_id ;

     @JoinColumn(name = "itemsize_id" , referencedColumnName = "id")
     @ManyToOne(optional = false , fetch = FetchType.EAGER)
     private Itemsize itemsize_id ;

    @JoinColumn(name = "itemstatus_id " , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Itemstatus itemstatus_id ;


     @JoinColumn(name = "employee_id" , referencedColumnName = "id")
     @ManyToOne(optional = false , fetch = FetchType.EAGER)
     private Employee employee_id;

    //constructor to nextnumber
    public Item(String itemcode) {
        this.itemcode=itemcode;
    }


    //constructor function(id , itemcode ,itemname)
    public Item(Integer id,String itemcode ,String itemname,Integer rop,Integer roq,BigDecimal saleprice,BigDecimal discountratio){
        this.id=id;
        this.itemcode=itemcode;
        this.itemname=itemname;
        this.rop=rop;
        this.roq=roq;
        this.saleprice=saleprice;
        this.discountratio=discountratio;

    }

    public Item(Integer id,String itemcode ,String itemname){
        this.id=id;
        this.itemcode=itemcode;
        this.itemname=itemname;


    }

    public Item(Integer id ,String itemname){
        this.id=id;
        this.itemname=itemname;


    }




}
