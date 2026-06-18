package com.uberlocal.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.uberlocal.model.Motorista;

public interface MotoristaRepository
        extends JpaRepository<Motorista, Long> {
}