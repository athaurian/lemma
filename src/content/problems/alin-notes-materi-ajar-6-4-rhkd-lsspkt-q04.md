---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 4
question_label: "Titik-titik tidak segaris"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-4-rhkd-lsspkt-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (p. 19)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan persamaan garis melalui titik-titik $(0, -2)$, $(1, -1)$, $(4, 7)$, $(6, 6)$.

Titik-titik tidak segaris, maka SPL TIDAK konsisten. Cari trend data dengan LSS.

## Hint

Write the line as $y = ax + b$ and form the overdetermined system. It has no exact solution, so minimize the error instead: solve the normal system $A^T A x = A^T b$.

## Solution

The four points give the equations

$$-2 = b, \qquad -1 = a + b, \qquad 7 = 4a + b, \qquad 6 = 6a + b,$$

that is, $A v = y$ with

$$A = \begin{bmatrix} 0 & 1 \\ 1 & 1 \\ 4 & 1 \\ 6 & 1 \end{bmatrix}, \qquad v = \begin{bmatrix} a \\ b \end{bmatrix}, \qquad y = \begin{bmatrix} -2 \\ -1 \\ 7 \\ 6 \end{bmatrix}.$$

The normal system is $A^T A v = A^T y$:

$$A^T A = \begin{bmatrix} 53 & 11 \\ 11 & 4 \end{bmatrix}, \qquad A^T y = \begin{bmatrix} 63 \\ 10 \end{bmatrix}.$$

Its determinant is $53 \cdot 4 - 11^2 = 91$, so

$$a = \frac{142}{91}, \qquad b = -\frac{163}{91}.$$

$$\boxed{y = \frac{142}{91}x - \frac{163}{91} \approx 1.5604x - 1.7912}$$

The sum of squared errors is $\frac{874}{91} \approx 9.604$.
