---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 7
question_label: "Latihan 6"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-4-rhkd-lsspkt-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (pp. 29-30)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints only the data table and the label SPL. The continuation on p. 30 fits y = ax + b through the normal system, so the task is stated explicitly here."
---

## Problem

Sebuah eksperimen menghasilkan data sbb:

| $x$ | $y$ |
| --- | --- |
| 1 | 1 |
| 4 | 2 |
| 8 | 4 |
| 11 | 5 |

Tentukan penyelesaian kuadrat terkecil untuk model garis $y = ax + b$.

## Hint

Build the matrix $A$ whose rows are $(x_i, 1)$ and the vector $y = (y_i)$. Solve the normal system $A^T A \begin{bmatrix} a \\ b \end{bmatrix} = A^T y$.

## Solution

With $A = \begin{bmatrix} 1 & 1 \\ 4 & 1 \\ 8 & 1 \\ 11 & 1 \end{bmatrix}$ and $y = \begin{bmatrix} 1 \\ 2 \\ 4 \\ 5 \end{bmatrix}$ the model gives the system

$$\begin{bmatrix} 1 & 1 \\ 4 & 1 \\ 8 & 1 \\ 11 & 1 \end{bmatrix} \begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \\ 4 \\ 5 \end{bmatrix}.$$

The normal system is $A^T A \begin{bmatrix} a \\ b \end{bmatrix} = A^T y$ with

$$A^T A = \begin{bmatrix} 202 & 24 \\ 24 & 4 \end{bmatrix}, \qquad A^T y = \begin{bmatrix} 96 \\ 12 \end{bmatrix}.$$

So $202a + 24b = 96$ and $24a + 4b = 12$. The second equation gives $6a + b = 3$, that is $b = 3 - 6a$. Substituting,

$$202a + 24(3 - 6a) = 96 \qquad \Longrightarrow \qquad 58a = 24 \qquad \Longrightarrow \qquad a = \frac{12}{29},$$

and $b = 3 - \frac{72}{29} = \frac{15}{29}$.

$$\boxed{y = \frac{12}{29}x + \frac{15}{29} \approx 0.4138x + 0.5172}$$

The residuals are $-\frac{2}{29}$, $\frac{5}{29}$, $-\frac{5}{29}$, $\frac{2}{29}$, so the sum of squared errors is $\frac{2}{29}$.
