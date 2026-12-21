---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 13
question_label: "Contoh 19"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 29)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed B has (1,2) entry 2, but P A P^{-1} = [[1, 1], [6, 4]]. With that entry equal to 1, det(B) = -2 agrees with the printed det(B) = -2."
---

## Problem

Contoh 19: dua matriks similar

Matriks $A$ dan $B$ berikut ini similar.

$$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 \\ 6 & 4 \end{pmatrix}$$

Dengan $P = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, tunjukkan bahwa

$$B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & \frac{1}{2} \end{pmatrix} = P A P^{-1},$$

dan periksa bahwa $\det(A) = \det(B)$ dan $\operatorname{trace}(A) = \operatorname{trace}(B)$.

## Hint

$P$ is diagonal, so $P^{-1}$ inverts its diagonal entries. Multiply from the right first, then from the left, and compare with the printed $B$. Determinant and trace are invariants of similarity.

## Solution

Since $P = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, we have $P^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$. Then

$$A P^{-1} = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & \frac{1}{2} \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 3 & 2 \end{pmatrix},$$

$$P A P^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 3 & 2 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 6 & 4 \end{pmatrix}.$$

This is the printed $B$ except for the $(1,2)$ entry: the computation gives $1$, while the slide prints $2$. With the corrected entry,

$$\det(A) = 1 \cdot 4 - 2 \cdot 3 = -2 = \det(B), \qquad \operatorname{trace}(A) = 1 + 4 = 5 = \operatorname{trace}(B).$$

[Verification Note: for the printed $B = \begin{pmatrix} 1 & 2 \\ 6 & 4 \end{pmatrix}$ we get $\det(B) = -8$, not $-2$, and $B \neq P A P^{-1}$. The $(1,2)$ entry should be $1$.]

Note also that the slide writes the product as $P A P^{-1}$ while the definition of similarity is $B = P^{-1}AP$. Both describe the same relation, since $B = P A P^{-1}$ is equivalent to $A = P^{-1} B P$.
