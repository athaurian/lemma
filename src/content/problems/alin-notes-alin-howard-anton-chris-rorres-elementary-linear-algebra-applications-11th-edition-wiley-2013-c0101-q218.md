---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q218"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(l)"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)–(l) determine whether the statement is true or false, and justify your answer.

If $A$ has a row of zeros, then so does $\operatorname{adj}(A)$.

## Hint

Build the adjoint from the cofactors and try a small matrix whose zero row leaves the other rows independent.

## Solution

Take
$$A = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}.$$
Its first row is zero. The nine cofactors are
$$C_{11} = 1, \quad C_{12} = -1, \quad C_{13} = 1,$$
$$C_{21} = 0, \quad C_{22} = 0, \quad C_{23} = 0,$$
$$C_{31} = 0, \quad C_{32} = 0, \quad C_{33} = 0,$$
so
$$\operatorname{adj}(A) = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 0 & 0 \\ 1 & 0 & 0 \end{bmatrix},$$
whose rows are all nonzero. Since $A$ has a row of zeros but $\operatorname{adj}(A)$ has none, the statement is false.

(One can check that $A\operatorname{adj}(A) = 0 = \det(A)I_3$.)
