package com.senai.mercadoapi.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.*; // Importação da lib de validação

@Entity
@Table(name = "produtos")
public class Produto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 1. O nome não pode ser nulo e nem vazio.
    // O banco de dados também é avisado (nullable = false)
    @NotBlank(message = "O nome do produto é obrigatório")
    @Column(nullable = false)
    private String nome;

    // 2. A quantidade deve ser um número inteiro maior ou igual a 0
    @Min(value = 0, message = "A quantidade deve ser no mínimo 0")
    private int quantidade;

    // 3. O preço deve ser positivo ou zero. 
    // Usar BigDecimal seria o ideal científico, mas manteremos double para facilitar.
    @PositiveOrZero(message = "O preço deve ser maior ou igual a zero")
    private double preco;

    // --- Construtores ---
    public Produto() { }

    public Produto(String nome, int quantidade, double preco) {
        this.nome = nome;
        this.quantidade = quantidade;
        this.preco = preco;
    }

    // --- Getters e Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public int getQuantidade() { return quantidade; }
    public void setQuantidade(int quantidade) { this.quantidade = quantidade; }

    public double getPreco() { return preco; }
    public void setPreco(double preco) { this.preco = preco; }
}