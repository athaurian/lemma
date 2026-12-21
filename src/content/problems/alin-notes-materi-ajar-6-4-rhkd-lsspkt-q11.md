---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 11
question_label: "Post-test"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice:
  - "SALAH"
  - "BENAR"
  - "SALAH"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (p. 42)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The post-test slide prints no answers. The true/false verdicts and reasons are derived here."
---

## Problem

Tentukan pernyataan berikut benar/salah dan berikan alasan.

**(1)** Penyelesaian kuadrat terkecil dari $Ax = b$ adalah $(A^T A)^{-1} A^T b = A^{-1} b$

**(2)** Diketahui bahwa $\lVert a + b \rVert^2 = \lVert a \rVert^2 + \lVert b \rVert^2$, maka $a$ dan $b$ ortogonal.

**(3)** SPL yang konsisten tidak memiliki penyelesaian kuadrat terkecil.

## Hint

Test each statement against the definition: a least squares solution minimizes $\lVert Ax - b \rVert$, and it coincides with the exact solution whenever the system is consistent. For the second statement, expand the squared norm.

## Solution

**1. Salah.** The expression $(A^T A)^{-1} A^T b$ is defined only when $A^T A$ is invertible, and $A^{-1} b$ only when $A$ is square and invertible. For a matrix with more rows than columns, $A^{-1}$ does not exist, yet the least squares solution does. The two expressions agree only in the square invertible case, where $(A^T A)^{-1} A^T = A^{-1}$.

**2. Benar.** Expanding,

$$\lVert a + b \rVert^2 = \langle a + b, a + b \rangle = \lVert a \rVert^2 + 2\langle a, b \rangle + \lVert b \rVert^2.$$

Equality with $\lVert a \rVert^2 + \lVert b \rVert^2$ forces $\langle a, b \rangle = 0$, which means $a$ and $b$ are orthogonal. The statement is also true when $a$ or $b$ is the zero vector, since the zero vector is orthogonal to every vector.

**3. Salah.** If $Ax = b$ is consistent, an exact solution has residual $0$, the minimum of $\lVert Ax - b \rVert$. That solution is a least squares solution, so a consistent system always has one. When the columns of $A$ are linearly independent it is unique.
