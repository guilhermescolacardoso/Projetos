package com.uberlocal.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.uberlocal.model.Corrida;
import com.uberlocal.repository.CorridaRepository;

@Service
public class CorridaService {

private final CorridaRepository corridaRepository;

public CorridaService(
        CorridaRepository corridaRepository) {

    this.corridaRepository = corridaRepository;
}

public Corrida salvar(
        Corrida corrida) {

    return corridaRepository.save(corrida);
}

public List<Corrida> listar() {

    return corridaRepository.findAll();
}

public Corrida aceitar(
        Long corridaId,
        String nomeMotorista) {

    Corrida corrida =
            corridaRepository
                    .findById(corridaId)
                    .orElseThrow();

    corrida.setStatus("ACEITA");

    corrida.setNomeMotorista(
            nomeMotorista);

    return corridaRepository.save(
            corrida);
}

public Corrida finalizar(
        Long corridaId) {

    Corrida corrida =
            corridaRepository
                    .findById(corridaId)
                    .orElseThrow();

    corrida.setStatus(
            "FINALIZADA");

    return corridaRepository.save(
            corrida);
}

}
