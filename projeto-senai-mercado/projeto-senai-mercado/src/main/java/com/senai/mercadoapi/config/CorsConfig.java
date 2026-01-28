package com.senai.mercadoapi.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration // 1. Diz ao Spring que esta é uma classe de configuração (Bootstrapping)
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**") // 2. Aplica essa regra para TODAS as URLs da API
                .allowedOrigins("http://127.0.0.1:5500", "http://localhost:5500") // 3. A lista VIP: Quem pode acessar?
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "HEAD", "TRACE", "CONNECT"); // 4. Quais métodos são permitidos?
    }
}