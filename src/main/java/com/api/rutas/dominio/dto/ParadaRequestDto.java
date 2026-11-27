package com.api.rutas.dominio.dto;

import java.math.BigDecimal;

public class ParadaRequestDto {

    private int orden;
    private String nombre;
    private Integer idRuta;
    private BigDecimal longitud;
    private BigDecimal latitud;
    private String descripcion;

    public int getOrden() {
        return orden;
    }

    public String getNombre() {
        return nombre;
    }

    public Integer getIdRuta() {
        return idRuta;
    }

    public BigDecimal getLongitud() {
        return longitud;
    }

    public BigDecimal getLatitud() {
        return latitud;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setOrden(int orden) {
        this.orden = orden;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setIdRuta(int idRuta) {
        this.idRuta = idRuta;
    }

    public void setLongitud(BigDecimal longitud) {
        this.longitud = longitud;
    }

    public void setLatitud(BigDecimal latitud) {
        this.latitud = latitud;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

}
