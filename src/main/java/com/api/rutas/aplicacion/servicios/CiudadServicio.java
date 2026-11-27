package com.api.rutas.aplicacion.servicios;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.api.rutas.dominio.dto.CiudadRequestDto;
import com.api.rutas.dominio.entidades.Ciudad;
import com.api.rutas.dominio.entidades.Pais;
import com.api.rutas.infraestructura.ICiudadRepositorio;
import com.api.rutas.infraestructura.IPaisRepositorio;

@Service
public class CiudadServicio {

    @Autowired
    private ICiudadRepositorio repositorio;

    @Autowired
    private IPaisRepositorio paisRepositorio;

    public List<Ciudad> listar() {
        return repositorio.findAll(Sort.by(Sort.Direction.ASC, "nombre"));
    }

    public Ciudad obtenerCiudadPorId(int id) {
        return repositorio.findById(id).isEmpty() ? null : repositorio.findById(id).get();
    }

    public Ciudad guardarCiudad(CiudadRequestDto ciudad) {

        Pais pais = paisRepositorio.findById(ciudad.getIdPais())
                .orElseThrow(() -> new RuntimeException("No se encotró el pais con el id: " + ciudad.getIdPais()));

        Ciudad nuevaCiudad = new Ciudad();

        nuevaCiudad.setNombre(ciudad.getNombre());
        nuevaCiudad.setPais(pais);
        nuevaCiudad.setLatitud(ciudad.getLatitud());
        nuevaCiudad.setLongitud(ciudad.getLongitud());
        return repositorio.save(nuevaCiudad);
    }

    public Ciudad actualizarCiudad(int id, CiudadRequestDto ciudad) {

        Ciudad ciudadExistente = repositorio.findById(id)
                .orElseThrow(() -> new RuntimeException("No se encontró la ciudad con el id: " + id));

        if (ciudad.getIdPais() != null) {
            Pais pais = paisRepositorio.findById(ciudad.getIdPais())
                    .orElseThrow(() -> new RuntimeException("No se encotró el pais con el id: " + ciudad.getIdPais()));
            ciudadExistente.setPais(pais);
        }

        ciudadExistente.setNombre(ciudad.getNombre());
        ciudadExistente.setLatitud(ciudad.getLatitud());
        ciudadExistente.setLongitud(ciudad.getLongitud());

        return repositorio.save(ciudadExistente);
    }

    public boolean eliminarCiudad(int id) {
        try {
            repositorio.deleteById(id);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}
