package com.api.rutas.dominio.entidades;

import java.math.BigDecimal;

import jakarta.persistence.*;

@Entity
@Table(name = "ciudad", uniqueConstraints = { @UniqueConstraint(columnNames = { "idPais", "nombre" }) })
public class Ciudad {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO, generator = "ciudad_id_seq")
    @SequenceGenerator(name = "ciudad_id_seq", sequenceName = "ciudad_id_seq", allocationSize = 1)
    @Column(name = "id")
    private int id;

    @Column(name = "nombre", length = 50, nullable = false)
    private String nombre;

    @ManyToOne
    @JoinColumn(name = "idPais", nullable = false, foreignKey = @ForeignKey(name = "fkciudad_idpais"))
    private Pais pais;

    @Column(name = "longitud", nullable = false, precision = 10, scale = 7)
    private BigDecimal longitud;

    @Column(name = "latitud", nullable = false, precision = 10, scale = 7)
    private BigDecimal latitud;

    public Ciudad() {
    }

    public Ciudad(int id, String nombre, Pais pais, BigDecimal longitud, BigDecimal latitud) {
        this.id = id;
        this.nombre = nombre;
        this.pais = pais;
        this.longitud = longitud;
        this.latitud = latitud;
    }

    public int getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public Pais getPais() {
        return pais;
    }

    public BigDecimal getLongitud() {
        return longitud;
    }

    public BigDecimal getLatitud() {
        return latitud;
    }

    public void setId(int id) {
        this.id = id;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setPais(Pais pais) {
        this.pais = pais;
    }

    public void setLongitud(BigDecimal longitud) {
        this.longitud = longitud;
    }

    public void setLatitud(BigDecimal latitud) {
        this.latitud = latitud;
    }

}
