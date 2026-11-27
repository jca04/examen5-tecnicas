package com.api.rutas.aplicacion.servicios;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.api.rutas.dominio.dto.PaisRequestDto;
import com.api.rutas.dominio.entidades.Pais;
import com.api.rutas.infraestructura.IPaisRepositorio;

@Service
public class PaisServicio {

    @Autowired
    private IPaisRepositorio repositorio;

    public List<Pais> listar() {
        return repositorio.findAll(Sort.by(Sort.Direction.ASC, "nombre"));
    }

    public Pais get(int id) {
        return repositorio.findById(id).orElse(null);
    }

    public Pais agregar(PaisRequestDto paisDto) {
        Pais pais = new Pais();
        pais.setNombre(paisDto.getNombre());
        pais.setCodigoAlfa2(paisDto.getCodigoAlfa2());
        return repositorio.save(pais);
    }

    public Pais modificar(int idPais, PaisRequestDto paisDto) {
        if (!repositorio.existsById(idPais)) {
            return null;
        }
        Pais pais = repositorio.findById(idPais).orElse(null);
        pais.setNombre(paisDto.getNombre());
        pais.setCodigoAlfa2(paisDto.getCodigoAlfa2());
        return repositorio.save(pais);
    }

    public boolean eliminar(int id) {
        try {
            repositorio.deleteById(id);
            return true;
        } catch (Exception ex) {
            return false;
        }
    }

}
