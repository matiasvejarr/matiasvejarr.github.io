# ¿Cero elementos sobreexpresados con H3K27ac es mucho o poco?
# Conteos: Tabla 1 de la tesis (Véjar, 2021). Ejecutar: Rscript fisher.R
te <- data.frame(
  clase        = c("LTR", "LINE", "SINE", "DNA"),
  sobre_marca  = c(0, 0, 0, 0),
  sobre_sin    = c(24, 49, 12, 5),
  igual_marca  = c(18, 10, 10, 0),
  igual_sin    = c(5069, 9561, 11813, 3050)
)
te <- rbind(te, data.frame(clase = "Total", t(colSums(te[-1]))))

analizar <- function(i) {
  x <- te[i, ]
  m <- matrix(c(x$sobre_marca, x$sobre_sin, x$igual_marca, x$igual_sin), 2, byrow = TRUE)
  data.frame(clase = x$clase,
             esperados = sum(m[1, ]) * sum(m[, 1]) / sum(m),  # si no hubiera relación
             observados = m[1, 1],
             p_fisher = fisher.test(m)$p.value)
}
print(do.call(rbind, lapply(seq_len(nrow(te)), analizar)), digits = 3, row.names = FALSE)
