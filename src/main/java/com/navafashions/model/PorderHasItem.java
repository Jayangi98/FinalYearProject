package com.navafashions.model;


import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "porder_has_item")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PorderHasItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id;

    @Column(name = "purchaseprice")
    @Basic(optional = false)
    private BigDecimal purchaseprice ;

    @Column(name = "qty")
    @Basic(optional = false)
    private Integer qty ;

    @Column(name = "linetotal")
    @Basic(optional = false)
    private BigDecimal linetotal ;




    @JoinColumn(name = "porder_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    @JsonIgnore
    private Porder porder_id ;


    @JoinColumn(name = " item_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Item item_id ;

}
