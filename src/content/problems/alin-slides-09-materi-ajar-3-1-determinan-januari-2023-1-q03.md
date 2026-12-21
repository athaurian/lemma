---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 3
question_label: "Contoh 1: penerapan Aturan Sarrus"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 11)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Contoh 1: penerapan Aturan Sarrus

$$M = \begin{pmatrix} 3 & 1 \\ 4 & -2 \end{pmatrix}, \qquad K = \begin{pmatrix} 3 & 2 & 2 \\ 1 & 2 & 3 \\ 4 & 4 & 5 \end{pmatrix}$$

Pertanyaan: apakah metode di atas dapat diterapkan pada matriks 4x4, 5x5 dst?

## Hint

For $2 \times 2$ and $3 \times 3$ the diagonal scheme (Sarrus) reproduces all elementary products. Count the elementary products for a $4 \times 4$ matrix and compare with the number of diagonals the scheme draws.

## Solution

For $M$:
$$\det(M) = 3 \cdot (-2) - 1 \cdot 4 = -6 - 4 = -10.$$

For $K$, Sarrus sums the three downward diagonals minus the three upward diagonals:
$$\det(K) = 3 \cdot 2 \cdot 5 + 2 \cdot 3 \cdot 4 + 2 \cdot 1 \cdot 4 - (2 \cdot 2 \cdot 4 + 3 \cdot 3 \cdot 4 + 2 \cdot 1 \cdot 5) = 30 + 24 + 8 - (16 + 36 + 10) = 62 - 62 = 0.$$

No, the method does not extend to $4 \times 4$, $5 \times 5$ and beyond. A $4 \times 4$ matrix has $4! = 24$ elementary products, but the diagonal scheme draws only $2 \cdot 4 = 8$ diagonals, and even those do not all carry the correct sign. Sarrus is valid only for $2 \times 2$ and $3 \times 3$. For larger matrices use the combinatorial definition, cofactor expansion, or row reduction.
