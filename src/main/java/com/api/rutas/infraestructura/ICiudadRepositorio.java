package com.api.rutas.infraestructura;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.api.rutas.dominio.entidades.Ciudad;

@Repository
public interface ICiudadRepositorio extends JpaRepository<Ciudad, Integer> {

}
