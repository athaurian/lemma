---
id: "alin-slides-23-6a-rhkd-panjang-jarak-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - RHKD Panjang Jarak (23_6a)"
paper_slug: "alin-slides-23-6a-rhkd-panjang-jarak"
question_number: 8
question_label: "Menghitung panjang vektor"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-23-6a-rhkd-panjang-jarak-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/23_6a RHKD Panjang Jarak .pdf (p. 50)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide computation from the RHKD Panjang Jarak deck. The slide prints the task but not the numeric answer."
  - "Academic year and term are not printed on the slides."
---

## Problem

Menghitung panjang vektor

RHKD: $M^{2 \times 2}$, $\langle A, B \rangle = \operatorname{trace}(A^T B)$
$$A = \begin{pmatrix} 1 & 2 \\ -1 & 0 \end{pmatrix},$$
Panjang $A$ adalah $\sqrt{\operatorname{trace}(A^T A)}$

## Hint

Compute $A^T A$ first, then sum its diagonal entries.

## Solution

The transpose is $A^T = \begin{pmatrix} 1 & -1 \\ 2 & 0 \end{pmatrix}$. Then
$$A^T A = \begin{pmatrix} 1 & -1 \\ 2 & 0 \end{pmatrix} \begin{pmatrix} 1 & 2 \\ -1 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 2 \\ 2 & 4 \end{pmatrix}.$$
The trace is the sum of the diagonal entries, $2 + 4 = 6$, so
$$\lVert A \rVert = \sqrt{\operatorname{trace}(A^T A)} = \sqrt{6}.$$
This is the Frobenius norm of $A$, which also equals $\sqrt{1^2 + 2^2 + (-1)^2 + 0^2} = \sqrt{6}$.
