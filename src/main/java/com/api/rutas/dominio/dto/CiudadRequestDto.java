package com.api.rutas.dominio.dto;

import java.math.BigDecimal;

public class CiudadRequestDto {

    private String nombre;
    private Integer idPais;
    private BigDecimal longitud;
    private BigDecimal latitud;

    public String getNombre() {
        return nombre;
    }

    public Integer getIdPais() {
        return idPais;
    }

    public BigDecimal getLongitud() {
        return longitud;
    }

    public BigDecimal getLatitud() {
        return latitud;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setIdPais(Integer idPais) {
        this.idPais = idPais;
    }

    public void setLongitud(BigDecimal longitud) {
        this.longitud = longitud;
    }

    public void setLatitud(BigDecimal latitud) {
        this.latitud = latitud;
    }

}
