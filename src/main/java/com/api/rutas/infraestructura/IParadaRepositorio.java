package com.api.rutas.infraestructura;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.api.rutas.dominio.entidades.Parada;

@Repository
public interface IParadaRepositorio extends JpaRepository<Parada, Integer> {

    List<Parada> findByRutaIdOrderByOrdenAsc(int idRuta);

    void deleteByRutaId(int idRuta);
}
