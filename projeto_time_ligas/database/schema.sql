-- Criação do banco de dados
CREATE DATABASE IF NOT EXISTS times_ligas_db;
USE times_ligas_db;

-- Tabela de Ligas
CREATE TABLE IF NOT EXISTS ligas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    pais VARCHAR(100) NOT NULL,
    ano_criacao INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela de Times
CREATE TABLE IF NOT EXISTS times (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    ano_fundacao INT,
    liga_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (liga_id) REFERENCES ligas(id) ON DELETE RESTRICT
);

-- Inserir dados de exemplo (opcional)
INSERT INTO ligas (nome, pais, ano_criacao) VALUES
('Brasileirão Série A', 'Brasil', 1971),
('Premier League', 'Inglaterra', 1992),
('La Liga', 'Espanha', 1929),
('Serie A', 'Itália', 1898);

INSERT INTO times (nome, cidade, ano_fundacao, liga_id) VALUES
('Flamengo', 'Rio de Janeiro', 1895, 1),
('Palmeiras', 'São Paulo', 1914, 1),
('Manchester United', 'Manchester', 1878, 2),
('Liverpool', 'Liverpool', 1892, 2),
('Real Madrid', 'Madrid', 1902, 3),
('Barcelona', 'Barcelona', 1899, 3),
('Juventus', 'Turim', 1897, 4),
('AC Milan', 'Milão', 1899, 4);

