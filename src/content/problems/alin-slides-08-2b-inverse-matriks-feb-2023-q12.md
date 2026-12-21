---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 12
question_label: "Post-test"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 50)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Post-test.

6. $Ax = 0$ mempunyai tak hingga banyak solusi, $A$ persegi, apa kesimpulanmu?
7. Pada kasus seperti apa metode menggunakan inverse tidak dapat digunakan untuk menyelesaikan SPL?
8. Pada prosedur apa saja yang menggunakan operasi baris elementer?

## Hint

For question 6, remember that a homogeneous square system with more than the trivial solution forces a free variable. For questions 7 and 8, list the situations where $A^{-1}$ does not exist and the algorithms you have seen that are built on row operations.

## Solution

6. If $A$ is square and $Ax = 0$ has infinitely many solutions, then $A$ is singular, that is, $\det(A) = 0$ and $A$ has no inverse. Equivalently, $\operatorname{EBT}(A)$ has a zero row and the columns of $A$ are linearly dependent.

7. The inverse method cannot be used when the coefficient matrix is not square, or when it is square but singular ($\det(A) = 0$). In those cases the system may be inconsistent or may have infinitely many solutions, so it is solved by reducing the augmented matrix.

8. Elementary row operations appear in eliminasi Gauss, eliminasi Gauss-Jordan, computing $A^{-1}$ from $[A \mid I]$, computing a determinant by row reduction, finding the rank and a basis of the row space, and deciding whether a system is consistent.
