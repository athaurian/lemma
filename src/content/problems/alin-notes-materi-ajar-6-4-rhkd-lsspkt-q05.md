---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 5
question_label: "Contoh 16"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-4-rhkd-lsspkt-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (pp. 24-25)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan titik2 $(0, 0)$, $(1, 2)$, dan $(2, 7)$. Akan dicari persamaan garis lurus yang merepresentasikan data tersebut. Kita konstruksi SPL dari data-data yang ada.

Misalkan persamaan garis lurus adalah $y = ax + b$. Kita akan mencari $a$ dan $b$.

## Hint

The three points are not collinear, which makes the system inconsistent. Minimize the error by solving the normal system $M^T M v = M^T b$.

## Solution

The three points give

$$0 = a \cdot 0 + b, \qquad 2 = a \cdot 1 + b, \qquad 7 = a \cdot 2 + b,$$

which in matrix form is $Mv = b$ with

$$M = \begin{bmatrix} 0 & 1 \\ 1 & 1 \\ 2 & 1 \end{bmatrix}, \qquad v = \begin{bmatrix} a \\ b \end{bmatrix}, \qquad b = \begin{bmatrix} 0 \\ 2 \\ 7 \end{bmatrix}.$$

This system is inconsistent, so we solve the normal system $M^T M v = M^T b$:

$$M^T M = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 1 & 1 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 1 & 1 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 3 \\ 3 & 3 \end{bmatrix},$$

$$M^T b = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 1 & 1 \end{bmatrix} \begin{bmatrix} 0 \\ 2 \\ 7 \end{bmatrix} = \begin{bmatrix} 16 \\ 9 \end{bmatrix}.$$

So

$$\begin{bmatrix} 5 & 3 \\ 3 & 3 \end{bmatrix} \begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 16 \\ 9 \end{bmatrix}.$$

The equations are $5a + 3b = 16$ and $3a + 3b = 9$. Subtracting gives $2a = 7$, so $a = \frac{7}{2}$. Then $3b = 9 - \frac{21}{2} = -\frac{3}{2}$, which gives $b = -\frac{1}{2}$.

$$\boxed{y = \frac{7}{2}x - \frac{1}{2}}$$

The residuals are $-\frac{1}{2}$, $1$, $-\frac{1}{2}$, so the sum of squared errors is $\frac{1}{4} + 1 + \frac{1}{4} = \frac{3}{2}$.
