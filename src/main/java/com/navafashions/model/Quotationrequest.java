package com.navafashions.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDate;


@Entity
@Table(name = "quotationrequest")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Quotationrequest {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id;

    @Column(name = "qrcode")
    @Basic(optional = false)
    private String qrcode;


    @Column(name = "requireddate")
    @Basic(optional = false)
    private LocalDate requireddate;

    @Column(name = "addeddate")
    @Basic(optional = false)
    private LocalDate addeddate;


    @Column(name = "description")
    @Basic(optional = true)
    private String description;

    @JoinColumn(name = "supplier_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Supplier supplier_id;




    @JoinColumn(name = "quotationrequeststatus_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Quotationrequeststatus quotationrequeststatus_id;


    @JoinColumn(name = "employee_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Employee employee_id;

    //constructor

    //constructor
    public Quotationrequest(String qrcode) {
        this.qrcode = qrcode;
    }



    //constructor
    public Quotationrequest (Integer id,String qrcode,Supplier supplier_id){
        this.id = id ;
        this.qrcode =qrcode;
        this.supplier_id =supplier_id;


    }



}
