---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
rubric_files: []
has_diagram: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 27)"
---

## Problem

Nilai-nilai eigen $A_{4 \times 4}$ adalah $-1, 3, 2$, dan $1$, maka dapat disimpulkan bahwa $\det(A) = -6$.

## Hint

The determinant is the product of the eigenvalues, counted with multiplicity.

## Solution

**Benar** (true). The characteristic polynomial of $A$ factors as

$$\det(\lambda I - A) = (\lambda - \lambda_1)(\lambda - \lambda_2)(\lambda - \lambda_3)(\lambda - \lambda_4),$$

with $\lambda_1, \lambda_2, \lambda_3, \lambda_4 = -1, 3, 2, 1$. Setting $\lambda = 0$ gives

$$\det(-A) = (-\lambda_1)(-\lambda_2)(-\lambda_3)(-\lambda_4) = \lambda_1\lambda_2\lambda_3\lambda_4,$$

because $n = 4$ is even. Since $\det(-A) = (-1)^4 \det(A) = \det(A)$, the determinant is the product of the eigenvalues:

$$\det(A) = (-1)(3)(2)(1) = -6.$$
