---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q13"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 13
question_label: "ESAI"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q13.py"
rubric_files: []
has_diagram: false
audit_notes:
  - "The ESAI slide (p. 31) prints two matrices, a 3x3 and a 2x2, under a single instruction. Both are kept in this one entry and solved."
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 31)"
---

## Problem

Tentukan nilai eigen

$$A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{pmatrix} \qquad A = \begin{bmatrix} 3 & 1 \\ -2 & 1 \end{bmatrix}$$

## Hint

The eigenvalues are the roots of the characteristic polynomial $\det(A - \lambda I) = 0$. Expand the determinant and factor.

## Solution

Call the $3 \times 3$ matrix $A_1$ and the $2 \times 2$ matrix $A_2$.

**For $A_1$**, expand along the first column:

$$\det(A_1 - \lambda I) = \begin{vmatrix} 1-\lambda & 1 & 1 \\ 0 & 3-\lambda & 3 \\ -2 & 1 & 1-\lambda \end{vmatrix} = (1-\lambda)\bigl[(3-\lambda)(1-\lambda) - 3\bigr] - 2\lambda = -\lambda(\lambda - 2)(\lambda - 3).$$

Hence the eigenvalues are $\lambda = 0$, $\lambda = 2$, and $\lambda = 3$. As a check, their sum $0 + 2 + 3 = 5$ equals $\operatorname{tr}(A_1) = 1 + 3 + 1$, and their product $0$ equals $\det(A_1) = 0$.

**For $A_2$**,

$$\det(A_2 - \lambda I) = \begin{vmatrix} 3-\lambda & 1 \\ -2 & 1-\lambda \end{vmatrix} = (3-\lambda)(1-\lambda) + 2 = \lambda^2 - 4\lambda + 5.$$

The discriminant is $16 - 20 = -4$, so the eigenvalues are complex,

$$\lambda = \frac{4 \pm \sqrt{-4}}{2} = 2 \pm i.$$

As a check, $(2 + i) + (2 - i) = 4 = \operatorname{tr}(A_2)$ and $(2 + i)(2 - i) = 5 = \det(A_2)$.
