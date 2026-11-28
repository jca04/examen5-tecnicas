package com.api.rutas.aplicacion.servicios;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.api.rutas.dominio.dto.ParadaRequestDto;
import com.api.rutas.dominio.entidades.Parada;
import com.api.rutas.dominio.entidades.Ruta;
import com.api.rutas.infraestructura.IParadaRepositorio;
import com.api.rutas.infraestructura.IRutaRepositorio;

@Service
public class ParadaServicio {

    @Autowired
    private IParadaRepositorio repositorio;

    @Autowired
    private IRutaRepositorio rutaRepositorio;

    public List<Parada> listar() {
        return repositorio.findAll(Sort.by(Sort.Direction.ASC, "nombre"));
    }

    public List<Parada> listarRuta(int idRuta) {
        return repositorio.findByRutaIdOrderByOrdenAsc(idRuta);
    }

    public Parada get(int id) {
        return repositorio.findById(id).orElse(null);
    }

    public Parada agregar(ParadaRequestDto paradaDto) {
        Ruta ruta = rutaRepositorio.findById(paradaDto.getIdRuta())
                .orElseThrow(() -> new RuntimeException("No se encontró la ruta con el id: " + paradaDto.getIdRuta()));

        Parada nuevaParada = new Parada();
        nuevaParada.setNombre(paradaDto.getNombre());
        nuevaParada.setLatitud(paradaDto.getLatitud());
        nuevaParada.setLongitud(paradaDto.getLongitud());
        nuevaParada.setOrden(paradaDto.getOrden());
        nuevaParada.setTiempo(paradaDto.getTiempo());
        nuevaParada.setRuta(ruta);
        nuevaParada.setDescripcion(paradaDto.getDescripcion());
        return repositorio.save(nuevaParada);
    }

    public Parada modificar(int id, ParadaRequestDto paradaDto) {
        Parada paradaExistente = repositorio.findById(id).orElse(null);
        if (paradaExistente == null) {
            return null;
        }

        if (paradaDto.getIdRuta() != null) {
            Ruta ruta = rutaRepositorio.findById(paradaDto.getIdRuta())
                    .orElseThrow(
                            () -> new RuntimeException("No se encontró la ruta con el id: " + paradaDto.getIdRuta()));

            paradaExistente.setRuta(ruta);
        }

        paradaExistente.setNombre(paradaDto.getNombre());
        paradaExistente.setLatitud(paradaDto.getLatitud());
        paradaExistente.setLongitud(paradaDto.getLongitud());
        paradaExistente.setOrden(paradaDto.getOrden());
        paradaExistente.setTiempo(paradaDto.getTiempo());
        paradaExistente.setDescripcion(paradaDto.getDescripcion());

        return repositorio.save(paradaExistente);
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
