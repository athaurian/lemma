---
id: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.1 Operasi Aritmetika Matriks"
paper_slug: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks"
question_number: 4
question_label: "Contoh 9: 5A dan hubungan H dengan A"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_1 Operasi Aritmetika Matriks.pdf (p. 20)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 20 claims H = 50A, but the (1,1) entry of H is printed as 50 instead of 500."
---

## Problem

Contoh 9:

$$A = \begin{pmatrix} 10 & 22 \\ 1 & -1 \end{pmatrix}, \qquad H = \begin{pmatrix} 50 & 1100 \\ 50 & -50 \end{pmatrix}$$

$$5A = \begin{pmatrix} 5 \times 10 & 5 \times 22 \\ 5 \times 1 & 5 \times (-1) \end{pmatrix} = \begin{pmatrix} 50 & 110 \\ 5 & -5 \end{pmatrix}$$

Apa hubungan antara $H$ dan $A$?

## Hint

A scalar multiple of $A$ multiplies every entry of $A$ by the same number. Compare $H$ with $50A$ entry by entry.

## Solution

$5A$ is correct, every entry of $A$ is multiplied by $5$. The slide answers $H = 50A$. Compute the right side:

$$50A = \begin{pmatrix} 50 \times 10 & 50 \times 22 \\ 50 \times 1 & 50 \times (-1) \end{pmatrix} = \begin{pmatrix} 500 & 1100 \\ 50 & -50 \end{pmatrix}$$

Three entries agree with $H$, but the (1,1) entry does not: $H$ has $50$ there while $50A$ has $500$. As printed $H$ is not a scalar multiple of $A$ at all, since $H_{11}/A_{11} = 50/10 = 5$ while the other ratios $H_{ij}/A_{ij}$ all equal $50$. If the (1,1) entry of $H$ were $500$, the printed relation $H = 50A$ would hold.
