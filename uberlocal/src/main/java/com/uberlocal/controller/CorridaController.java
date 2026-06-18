package com.uberlocal.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.uberlocal.model.Corrida;
import com.uberlocal.service.CorridaService;

@RestController
@RequestMapping("/api/corridas")
@CrossOrigin("*")
public class CorridaController {

private final CorridaService corridaService;

public CorridaController(
        CorridaService corridaService) {

    this.corridaService = corridaService;
}

@PostMapping
public Corrida criar(
        @RequestBody Corrida corrida) {

    corrida.setStatus("PENDENTE");

    return corridaService.salvar(corrida);
}

@GetMapping
public List<Corrida> listar() {

    return corridaService.listar();
}

@PutMapping("/{id}/aceitar")
public Corrida aceitar(
        @PathVariable Long id,
        @RequestBody String nomeMotorista) {

    return corridaService.aceitar(
            id,
            nomeMotorista);
}

@PutMapping("/{id}/finalizar")
public Corrida finalizar(
        @PathVariable Long id) {

    return corridaService.finalizar(
            id);
}

}
