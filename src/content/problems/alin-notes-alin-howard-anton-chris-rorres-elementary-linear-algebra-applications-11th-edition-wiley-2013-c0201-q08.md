---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files: []
has_diagram: false
---

## Problem

The set of all $2 \times 2$ invertible matrices with the standard matrix addition and scalar multiplication.

## Hint

Look for the zero vector, and for a sum of invertible matrices that is not invertible.

## Solution

This set is not a vector space. The $2 \times 2$ zero matrix is not invertible, so Axiom 4 fails. Closure also fails: taking
$$U = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad V = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix},$$
both invertible, their sum $U + V$ is the zero matrix, which is not invertible (Axiom 1 fails), and $0U$ is the zero matrix as well (Axiom 6 fails).
