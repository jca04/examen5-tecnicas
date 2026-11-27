package com.api.rutas.dominio.dto;

public class PaisRequestDto {

    private String nombre;
    private String codigoAlfa2;

    public String getNombre() {
        return nombre;
    }

    public String getCodigoAlfa2() {
        return codigoAlfa2;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setCodigoAlfa2(String codigoAlfa2) {
        this.codigoAlfa2 = codigoAlfa2;
    }

}
