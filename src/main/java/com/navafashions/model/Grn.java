package com.navafashions.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;


@Entity
@Table(name = "grn")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Grn {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id ;

    @Column(name = "grncode")
    @Basic(optional = false)
    private String grncode  ;

    @Column(name = "supplierbillno")
    @Basic(optional = false)
    private String supplierbillno  ;


    @Column(name = "receiveddate")
    @Basic(optional = false)
    private LocalDate receiveddate ;

    @Column(name = "totalamount")
    @Basic(optional = false)
    private BigDecimal totalamount;

    @Column(name = "discountratio")
    @Basic(optional = false)
    private BigDecimal discountratio;

    @Column(name = "netamount")
    @Basic(optional = false)
    private BigDecimal netamount;


    @Column(name = "addeddate")
    @Basic(optional = false)
    private LocalDate addeddate;

    @Column(name = "description")
    @Basic(optional = true)
    private String description ;


    @JoinColumn(name = "supplier_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Supplier  supplier_id ;

    @JoinColumn(name = "porder_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Porder porder_id ;

    @JoinColumn(name = "supplierreturn_id" , referencedColumnName = "id")
    @ManyToOne(optional = true , fetch = FetchType.EAGER)
    private SupplierReturn supplierreturn_id ;


    @JoinColumn(name = "grnstatus_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Grnstatus grnstatus_id ;




     @JoinColumn(name = "employee_id" , referencedColumnName = "id")
     @ManyToOne(optional = false , fetch = FetchType.EAGER)
     private Employee employee_id;

   @OneToMany( cascade = CascadeType.ALL ,mappedBy = "grn_id" , fetch= FetchType.LAZY, orphanRemoval = true)
    private List<GrnHasItem>  grnHasItemList;

    //constructor to nextnumber
    public Grn(String grncode) {
        this.grncode=grncode;
    }

    //constructor function(id , grncode)
    public Grn(Integer id,String grncode){
        this.id=id;
        this.grncode=grncode;

    }





}
