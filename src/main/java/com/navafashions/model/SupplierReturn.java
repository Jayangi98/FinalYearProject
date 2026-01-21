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
@Table(name = "supplierreturn")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SupplierReturn {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id ;

    @Column(name = "supplierreturncode")
    @Basic(optional = false)
    private String supplierreturncode  ;

    @JoinColumn(name = "supplier_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Supplier supplier_id;


    @Column(name = "totalamount")
    @Basic(optional = false)
    private BigDecimal totalamount;

    @Column(name = "description")
    @Basic(optional = true)
    private String description ;

    @Column(name = "addeddate")
    @Basic(optional = false)
    private LocalDate addeddate;


    @JoinColumn(name = "supplierreturnstatus_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Supplierreturnstatus supplierreturnstatus_id ;


    @JoinColumn(name = "employee_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Employee employee_id;

    @OneToMany( cascade = CascadeType.ALL ,mappedBy = "supplierreturn_id" , fetch= FetchType.LAZY, orphanRemoval = true)
    private List<SupplierreturnHasItem>supplierreturnHasItemList;

    //constructor to nextnumber
    public SupplierReturn(String supplierreturncode) {
        this.supplierreturncode=supplierreturncode;
    }



    //constructor function(id , regno ,suppliername)
    public SupplierReturn(Integer id,String supplierreturncode){
        this.id=id;
        this.supplierreturncode=supplierreturncode;

    }



}
