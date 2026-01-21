package com.navafashions.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.math.BigDecimal;


@Entity
@Table(name = "loyaltypoint")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Loyalpoint {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id;

    @Column(name = "loyaltytype")
    @Basic(optional = false)
    private String loyaltytype;

    @Column(name = "sratio")
    @Basic(optional = false)
    private BigDecimal sratio;

    @Column(name = "endrate")
    @Basic(optional = false)
    private BigDecimal endrate;

    @Column(name = "pointaddratio")
    @Basic(optional = false)
    private BigDecimal pointaddratio;

    @Column(name = "discountratio")
    @Basic(optional = false)
    private BigDecimal discountratio;



    }



