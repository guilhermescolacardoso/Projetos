package com.uberlocal.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.uberlocal.model.Usuario;

public interface UsuarioRepository
extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByEmail(String email);
}