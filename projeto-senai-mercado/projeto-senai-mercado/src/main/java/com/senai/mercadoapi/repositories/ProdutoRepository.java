package com.senai.mercadoapi.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.senai.mercadoapi.entities.Produto;

@Repository
public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    // Apenas estender JpaRepository já nos dá o CRUD completo!
}
