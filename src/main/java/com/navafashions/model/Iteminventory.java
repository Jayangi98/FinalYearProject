package com.navafashions.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;


@Entity
@Table(name = "iteminventory")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Iteminventory {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Basic(optional = false)
    @Column(name = "id")
    private Integer id;

    @Column(name = "avaqty")
    @Basic(optional = false)
    private Integer avaqty;


    @Column(name = "totalqty")
    @Basic(optional = false)
    private Integer totalqty;

    @Column(name = "returnqty")
    @Basic(optional = false)
    private Integer returnqty;




    @JoinColumn(name = "item_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Item item_id;




    @JoinColumn(name = "inventorystatus_id" , referencedColumnName = "id")
    @ManyToOne(optional = false , fetch = FetchType.EAGER)
    private Inventorystatus inventorystatus_id;




}
