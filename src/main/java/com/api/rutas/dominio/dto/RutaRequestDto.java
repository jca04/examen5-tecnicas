package com.api.rutas.dominio.dto;

public class RutaRequestDto {

    private String nombre;
    private Integer idciudad;
    private Integer idtipo;
    private String descripcion;

    public String getNombre() {
        return nombre;
    }

    public Integer getIdciudad() {
        return idciudad;
    }

    public Integer getIdtipo() {
        return idtipo;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setIdciudad(Integer idciudad) {
        this.idciudad = idciudad;
    }

    public void setIdtipo(Integer idtipo) {
        this.idtipo = idtipo;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

}
