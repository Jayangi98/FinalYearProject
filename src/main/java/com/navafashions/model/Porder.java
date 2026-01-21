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
@Table(name = "porder")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Porder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id ;

    @Column(name = "pordercode")
    @Basic(optional = false)
    private String pordercode  ;

    @Column(name = "requireddate")
    @Basic(optional = false)
    private LocalDate requireddate ;

    @Column(name = "totalamount")
    @Basic(optional = false)
    private BigDecimal totalamount;




    @Column(name = "addeddate")
    @Basic(optional = false)
    private LocalDate addeddate;

    @Column(name = "description")
    @Basic(optional = true)
    private String description ;


    @JoinColumn(name = "supplier_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Supplier  supplier_id ;

    @JoinColumn(name = "quotation_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Quotation quotation_id ;



    @JoinColumn(name = "porderstatus_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Porderstatus porderstatus_id ;




     @JoinColumn(name = "employee_id" , referencedColumnName = "id")
     @ManyToOne(optional = false , fetch = FetchType.EAGER)
     private Employee employee_id;

     @OneToMany( cascade = CascadeType.ALL ,mappedBy = "porder_id" , fetch= FetchType.LAZY, orphanRemoval = true)
    private List<PorderHasItem> porderHasItemList;

    //constructor to nextnumber
    public Porder(String pordercode) {
        this.pordercode=pordercode;
    }

    //constructor function(id , pcode )
    public Porder(Integer id,String pordercode){
        this.id=id;
        this.pordercode=pordercode;

    }





}
