-- Un ORF coincide con un gen si comparten hebra y extremo 3' (codón de término)
CREATE VIEW cruce AS
SELECT g.*, o.inicio AS orf_inicio, o.fin AS orf_fin
FROM gen g LEFT JOIN orf o
  ON g.hebra = o.hebra
 AND CASE g.hebra WHEN '+' THEN g.fin = o.fin ELSE g.inicio = o.inicio END;

-- 1. Genes recuperados
SELECT COUNT(orf_inicio) AS recuperados, COUNT(*) AS genes FROM cruce;

-- 2. Genes que no se detectan, con su largo
SELECT producto, fin - inicio + 1 AS largo_nt FROM cruce WHERE orf_inicio IS NULL;

-- 3. Genes por hebra
SELECT hebra, COUNT(*) AS genes, ROUND(AVG(fin - inicio + 1)) AS largo_medio
FROM gen GROUP BY hebra;
