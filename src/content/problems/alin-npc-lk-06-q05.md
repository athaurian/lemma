---
id: "alin-npc-lk-06-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 5
question_label: "B5"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

a. Diketahui $A$ similar dengan $B$. Tunjukkan bahwa $A$ dan $B$ mempunyai determinan yang sama.

b. Jika $A$ dan $B$ merupakan matriks yang similar, mungkinkah terjadi bahwa $A$ invertibel sedangkan $B$ tidak invertibel (atau sebaliknya)?

## Hint

Similarity means $B = P^{-1}AP$ for an invertible $P$. Use the multiplicativity of the determinant, and then relate invertibility to a nonzero determinant.

## Solution

**a.** Similarity means $B = P^{-1}AP$ for some invertible $P$. Using $\det(XY) = \det(X)\det(Y)$,

$$\det(B) = \det(P^{-1}AP) = \det(P^{-1})\det(A)\det(P) = \det(A)\,\det(P^{-1})\det(P) = \det(A),$$

because $\det(P^{-1})\det(P) = \det(P^{-1}P) = \det(I) = 1$.

**b.** No. By part a, $\det(A) = \det(B)$, so

$$A \text{ invertible} \iff \det(A) \neq 0 \iff \det(B) \neq 0 \iff B \text{ invertible}.$$

So $A$ and $B$ are either both invertible or both singular. Concretely, if $A$ is invertible then $B^{-1} = (P^{-1}AP)^{-1} = P^{-1}A^{-1}P$, so $B$ is invertible as well, and the two inverses are similar.
