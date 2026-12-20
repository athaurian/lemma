---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 7
question_label: "Latihan Soal 7"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-8-aljabar-linear-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 24)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
  - "The slide prints no answer options, so the entry is recorded as short-answer."
---

## Problem

Diberikan matriks $A = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$

Berikut ini merupakan nilai eigen dari $A$ yaitu...

## Hint

Use $\det(\lambda I - A) = 0$ and solve the resulting quadratic equation over the complex numbers.

## Solution

$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -1 \\ 1 & \lambda \end{vmatrix} = \lambda^2 + 1 = 0,$$

so $\lambda^2 = -1$ and the eigenvalues are

$$\lambda = i \quad \text{and} \quad \lambda = -i.$$

Over the real numbers $A$ has no eigenvalues, because $\lambda^2 + 1$ has no real roots. Over the complex numbers the two eigenvalues are $i$ and $-i$.