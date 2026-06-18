package com.uberlocal.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.uberlocal.model.Motorista;
import com.uberlocal.repository.MotoristaRepository;

@Service
public class MotoristaService {

    private final MotoristaRepository motoristaRepository;

    public MotoristaService(
            MotoristaRepository motoristaRepository) {

        this.motoristaRepository = motoristaRepository;
    }

    public Motorista salvar(
            Motorista motorista) {

        return motoristaRepository.save(motorista);
    }

    public List<Motorista> listar() {

        return motoristaRepository.findAll();
    }

    public Motorista buscarPorId(
            Long id) {

        return motoristaRepository
                .findById(id)
                .orElseThrow();
    }
}