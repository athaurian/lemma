---
id: "alin-worksheet-npc-asistensi-1-alin-q17"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 17
question_label: "Slide 23"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-1-alin-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 23)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The matrices are embedded images on the slide. They were read from the pictures and transcribed."
---

## Problem

Diberikan SPL $Ax = b$ sebagai berikut, tentukan solusinya menggunakan OBE (Contoh: X1=2, X2=3, X3=3, apabila SPL tidak konsisten cukup tulis SPL Inkonsisten)

$$A = \begin{bmatrix} 1 & 3 & 1 \\ 2 & 1 & 3 \\ 1 & -2 & 2 \end{bmatrix}, \qquad x = \begin{bmatrix} X_1 \\ X_2 \\ X_3 \end{bmatrix}, \qquad b = \begin{bmatrix} 3 \\ 0 \\ 3 \end{bmatrix}$$

## Hint

Form the augmented matrix $[A\ b]$ and eliminate the first column. Watch for a row that becomes $[0\ 0\ 0\ |\ k]$ with $k \neq 0$.

## Solution

The augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & 3 & 1 & 3 \\ 2 & 1 & 3 & 0 \\ 1 & -2 & 2 & 3 \end{array}\right].$$

Apply $R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 - R_1$:

$$\left[\begin{array}{ccc|c} 1 & 3 & 1 & 3 \\ 0 & -5 & 1 & -6 \\ 0 & -5 & 1 & 0 \end{array}\right].$$

Then $R_3 \leftarrow R_3 - R_2$:

$$\left[\begin{array}{ccc|c} 1 & 3 & 1 & 3 \\ 0 & -5 & 1 & -6 \\ 0 & 0 & 0 & 6 \end{array}\right].$$

The last row reads

$$0X_1 + 0X_2 + 0X_3 = 6,$$

which is impossible. Equivalently, the rows give $-5X_2 + X_3 = -6$ and $-5X_2 + X_3 = 0$ at the same time.

So the system is inconsistent: **SPL Inkonsisten**.
