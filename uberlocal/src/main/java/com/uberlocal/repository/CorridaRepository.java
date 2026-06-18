package com.uberlocal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.uberlocal.model.Corrida;

public interface CorridaRepository
        extends JpaRepository<Corrida, Long> {
}