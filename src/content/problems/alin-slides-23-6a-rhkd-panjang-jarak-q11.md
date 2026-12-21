---
id: "alin-slides-23-6a-rhkd-panjang-jarak-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - RHKD Panjang Jarak (23_6a)"
paper_slug: "alin-slides-23-6a-rhkd-panjang-jarak"
question_number: 11
question_label: "Menghitung jarak antara dua vektor"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-23-6a-rhkd-panjang-jarak-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/23_6a RHKD Panjang Jarak .pdf (p. 54)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide computation from the RHKD Panjang Jarak deck. The slide prints the task but not the numeric answer."
  - "Academic year and term are not printed on the slides."
---

## Problem

Menghitung jarak antara dua vektor

RHKD: $M^{2 \times 2}$ didefinisikan: $\langle A, B \rangle = \operatorname{trace}(A^T B)$
$$A = \begin{pmatrix} 1 & 2 \\ -1 & 0 \end{pmatrix}, \quad B = \begin{pmatrix} 0 & 1 \\ 3 & 1 \end{pmatrix},$$
Jarak dari $A$ ke $B$ = $\lVert A - B \rVert$ = $\sqrt{\langle A - B, A - B \rangle}$
$$= \sqrt{\operatorname{trace}((A - B)^T (A - B))}$$

## Hint

Compute $D = A - B$, then $D^T D$, then the trace of that product.

## Solution

Subtract entrywise:
$$D = A - B = \begin{pmatrix} 1 & 2 \\ -1 & 0 \end{pmatrix} - \begin{pmatrix} 0 & 1 \\ 3 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ -4 & -1 \end{pmatrix}.$$
Then
$$D^T D = \begin{pmatrix} 1 & -4 \\ 1 & -1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ -4 & -1 \end{pmatrix} = \begin{pmatrix} 17 & 5 \\ 5 & 2 \end{pmatrix}.$$
The trace is $17 + 2 = 19$, so
$$d(A, B) = \lVert A - B \rVert = \sqrt{19}.$$
