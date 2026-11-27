package com.api.rutas.aplicacion.servicios;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.api.rutas.dominio.dto.TipoRequestDto;
import com.api.rutas.dominio.entidades.Tipo;
import com.api.rutas.infraestructura.ITipoRepositorio;

@Service
public class TipoServicio {

    @Autowired
    private ITipoRepositorio repositorio;

    public List<Tipo> listar() {
        return repositorio.findAll(Sort.by(Sort.Direction.ASC, "nombre"));
    }

    public Tipo get(int id) {
        return repositorio.findById(id).orElse(null);
    }

    public Tipo agregar(TipoRequestDto tipoDto) {
        Tipo tipo = new Tipo();
        tipo.setNombre(tipoDto.getNombre());
        return repositorio.save(tipo);
    }

    public Tipo modificar(int id, TipoRequestDto tipoDtoTipoRequestDto) {
        Tipo tipo = repositorio.findById(id).orElse(null);
        if (tipo == null) {
            return null;
        }
        tipo.setNombre(tipoDtoTipoRequestDto.getNombre());
        return repositorio.save(tipo);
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
