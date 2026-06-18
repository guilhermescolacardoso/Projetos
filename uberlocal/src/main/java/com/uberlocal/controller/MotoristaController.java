package com.uberlocal.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.uberlocal.model.Motorista;
import com.uberlocal.service.MotoristaService;

@RestController
@RequestMapping("/api/motoristas")
@CrossOrigin("*")
public class MotoristaController {

    private final MotoristaService motoristaService;

    public MotoristaController(
            MotoristaService motoristaService) {

        this.motoristaService = motoristaService;
    }

    @PostMapping
    public Motorista cadastrar(
            @RequestBody Motorista motorista) {

        return motoristaService.salvar(motorista);
    }

    @GetMapping
    public List<Motorista> listar() {

        return motoristaService.listar();
    }
}