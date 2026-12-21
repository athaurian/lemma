---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 1
question_label: "Review: matriks diagonal"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Review

- Bagaimana menghitung determinan matiks diagonal?
- Bagaimana menentukan inverse matriks diagonal?
- Bagaimana menentukan rank dan nulitas matiks diagonal?
- Sebutkan besaran dan operasi apa saja yang mudah dilakukan pada matriks diagonal?

## Hint

Write a diagonal matrix as $D = \operatorname{diag}(d_1, \dots, d_n)$ and answer each question entry by entry. Everything that only looks at one diagonal entry at a time is easy.

## Solution

Let $D = \operatorname{diag}(d_1, d_2, \dots, d_n)$, an $n \times n$ matrix whose only nonzero entries may be on the main diagonal.

- Determinan: expanding along any row gives
  $$\det(D) = d_1 d_2 \cdots d_n,$$
  the product of the diagonal entries. In particular $D$ is singular exactly when some $d_i = 0$.
- Inverse: if every $d_i \neq 0$, then
  $$D^{-1} = \operatorname{diag}\left(\frac{1}{d_1}, \frac{1}{d_2}, \dots, \frac{1}{d_n}\right),$$
  since the product of the two diagonal matrices is $I$. If some $d_i = 0$, then $\det(D) = 0$ and $D$ has no inverse.
- Rank dan nulitas: the columns of $D$ are $d_i \mathbf{e}_i$, so the rank counts the nonzero diagonal entries and the nullity counts the zero ones:
  $$\operatorname{rank}(D) = \#\{i : d_i \neq 0\}, \qquad \operatorname{nulitas}(D) = n - \operatorname{rank}(D) = \#\{i : d_i = 0\}.$$
  Both numbers are read directly from the diagonal.
- Besaran dan operasi yang mudah: addition and scalar multiplication act entrywise, multiplication is entrywise on the diagonal, and powers are $D^k = \operatorname{diag}(d_1^k, \dots, d_n^k)$. Also easy are the transpose ($D^T = D$), the trace ($\sum d_i$), the determinant, the inverse, and the eigenvalues, which are exactly $d_1, \dots, d_n$ with the standard basis vectors as eigenvectors.
