---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 12
question_label: "Latihan: Basis ruang vektor"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan: Basis ruang vektor

- B/S Basis dari ruang vektor $V$ tidak tunggal
- Berikan contoh tiga basis berbeda dari $\mathbb{R}^2$
- Berikan contoh lima basis berbeda dari $\mathbb{R}^3$
- Berikan basis $P^3$, $M^{2\times3}$
- B/S Banyak basis dari $V$ disebut dimensi dari $V$
- B/S Banyaknya vektor dalam basis ruang vektor $V$ pasti sama dan disebut dimensi
- Tentukan dimensi $P^n$, $M^{m\times n}$, $\mathbb{R}^n$

## Hint

A basis is a linearly independent spanning set, and every basis of a fixed space has the same number of vectors. That common number is the dimension.

## Solution

**B/S Basis tidak tunggal: Benar.** For example both $\{(1,0),(0,1)\}$ and $\{(1,1),(1,0)\}$ are bases of $\mathbb{R}^2$.

**Tiga basis berbeda dari $\mathbb{R}^2$:** $\{(1,0),(0,1)\}$, $\{(1,1),(1,0)\}$, $\{(1,0),(0,2)\}$.

**Lima basis berbeda dari $\mathbb{R}^3$:**

$$\{(1,0,0),(0,1,0),(0,0,1)\}, \quad \{(1,1,0),(0,1,0),(0,0,1)\}, \quad \{(1,0,0),(1,1,0),(0,0,2)\},$$

$$\{(1,2,3),(0,1,0),(0,0,1)\}, \quad \{(1,1,1),(1,1,0),(1,0,0)\}.$$

**Basis $P^3$ dan $M^{2\times3}$:** For $P^3$ a basis is $\{x^k \mid k = 0,1,2,3\}$, and the six matrix units $E_{ij}$ form a basis of $M^{2\times3}$.

**B/S Banyak basis disebut dimensi: Salah.** The number of bases is infinite, while the dimension is finite. The dimension is the number of vectors in one basis, not the number of bases.

**B/S Banyaknya vektor dalam basis pasti sama dan disebut dimensi: Benar.** Any two bases of a finite-dimensional space have the same cardinality.

**Dimensi:** $\dim(P^n) = n+1$, $\dim(M^{m\times n}) = mn$, $\dim(\mathbb{R}^n) = n$.

Reason: a polynomial of degree at most $n$ has $n+1$ coefficients, an $m \times n$ matrix has $mn$ entries, and $\mathbb{R}^n$ has $n$ coordinates.
