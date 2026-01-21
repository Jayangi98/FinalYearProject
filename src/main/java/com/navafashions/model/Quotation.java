package com.navafashions.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDate;
import java.util.List;


@Entity
@Table(name = "quotation")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Quotation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id ;

    @Column(name = "quotationcode")
    @Basic(optional = false)
    private String quotationcode ;

    @Column(name = "receiveddate")
    @Basic(optional = false)
    private LocalDate receiveddate ;

    @Column(name = "validfrom")
    @Basic(optional = false)
    private LocalDate validfrom;

    @Column(name = "validto")
    @Basic(optional = false)
    private LocalDate validto;


    @Column(name = "addeddate")
    @Basic(optional = false)
    private LocalDate addeddate;

    @Column(name = "description")
    @Basic(optional = true)
    private String description ;


    @JoinColumn(name = "quotationrequest_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Quotationrequest  quotationrequest_id;

     @JoinColumn(name = "quotationstatus_id" , referencedColumnName = "id")
     @ManyToOne(optional = false , fetch = FetchType.EAGER)
     private Quotationstatus quotationstatus_id ;



     @JoinColumn(name = "employee_id" , referencedColumnName = "id")
     @ManyToOne(optional = false , fetch = FetchType.EAGER)
     private Employee employee_id;


     @OneToMany( cascade = CascadeType.ALL ,mappedBy = "quotation_id" , fetch= FetchType.LAZY, orphanRemoval = true)
     private List <QuotationHasItem> quotationHasItemList ;

    //constructor to nextnumber
    public Quotation(String quotationcode) {
        this.quotationcode=quotationcode;
    }

    //constructor function(id , quotationcode ,)
    public Quotation(Integer id,String quotationcode){
        this.id=id;
        this.quotationcode=quotationcode;


    }


}
