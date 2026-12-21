---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 3
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 15)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 1: penerapan Aturan Sarrus

$$M=\begin{pmatrix}3&1\\4&-2\end{pmatrix},\qquad K=\begin{pmatrix}3&2&2\\1&2&3\\4&4&5\end{pmatrix}$$

Pertanyaan: apakah metode di atas dapat diterapkan pada matriks 4x4, 5x5 dst?

## Hint

Write the first two columns again to the right of a $3\times3$ matrix, add the three down-right products and subtract the three down-left products. Count how many products a $4\times4$ or $5\times5$ matrix really has.

## Solution

For $M$: $\det(M)=3\cdot(-2)-1\cdot4=-6-4=-10$.

For $K$, repeat the first two columns and use Sarrus:

$$\det(K)=3\cdot2\cdot5+2\cdot3\cdot4+2\cdot1\cdot4-(2\cdot2\cdot4+3\cdot3\cdot4+2\cdot1\cdot5)=30+24+8-(16+36+10)=62-62=0.$$

The method cannot be used for $4\times4$, $5\times5$ and larger matrices. A determinant of an $n\times n$ matrix is a sum of $n!$ signed elementary products, and the diagonal picture produces only $2n$ of them: for $n=4$ that is $8$ products instead of $4!=24$, and for $n=5$ it is $10$ instead of $5!=120$. For $n\ge4$ the diagonal picture also gives some products the wrong sign, so Sarrus works only for $2\times2$ and $3\times3$ matrices.

