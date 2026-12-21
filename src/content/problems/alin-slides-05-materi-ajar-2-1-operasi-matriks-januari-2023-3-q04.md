---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
question_number: 4
question_label: "Contoh 9: 5A dan hubungan H dengan A"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Slide 19 claims H = 50A, but the (1,1) entry of H is printed as 50 instead of 500."
---

## Problem

Contoh 9:

$$A = \begin{pmatrix} 10 & 22 \\ 1 & -1 \end{pmatrix}, \qquad H = \begin{pmatrix} 50 & 1100 \\ 50 & -50 \end{pmatrix}$$

$$5A = \begin{pmatrix} 5 \times 10 & 5 \times 22 \\ 5 \times 1 & 5 \times (-1) \end{pmatrix} = \begin{pmatrix} 50 & 110 \\ 5 & -5 \end{pmatrix}$$

Apa hubungan antara $H$ dan $A$?

## Hint

A scalar multiple of $A$ multiplies every entry of $A$ by the same number. Compare $H$ with $50A$ entry by entry.

## Solution

$5A$ is correct: every entry of $A$ is multiplied by $5$. The slide answers $H = 50A$. Compute the right side:

$$50A = \begin{pmatrix} 50 \times 10 & 50 \times 22 \\ 50 \times 1 & 50 \times (-1) \end{pmatrix} = \begin{pmatrix} 500 & 1100 \\ 50 & -50 \end{pmatrix}$$

Three entries agree with $H$, but the $(1,1)$ entry does not: $H$ has $50$ there while $50A$ has $500$. As printed, $H$ is not a scalar multiple of $A$ at all, since $H_{11}/A_{11} = 50/10 = 5$ while the other ratios $H_{ij}/A_{ij}$ all equal $50$. If the $(1,1)$ entry of $H$ were $500$, the printed relation $H = 50A$ would hold.
