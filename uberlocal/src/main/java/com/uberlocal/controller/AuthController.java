package com.uberlocal.controller;

import org.springframework.web.bind.annotation.*;

import com.uberlocal.dto.CadastroDTO;
import com.uberlocal.dto.LoginDTO;
import com.uberlocal.model.Usuario;
import com.uberlocal.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public Usuario cadastrar(
            @RequestBody CadastroDTO dto) {

        return authService.cadastrar(dto);
    }

    @PostMapping("/login")
public Usuario login(
        @RequestBody LoginDTO dto){

    return authService.login(
            dto.getEmail(),
            dto.getSenha());
}
}

