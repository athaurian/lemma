---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 122
question_label: "8"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q122.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the following vectors do not form a basis for $P_2$.
$$1 - 3x + 2x^2, \quad 1 + x + 4x^2, \quad 1 - 7x$$

## Hint

Three vectors in $P_2$ fail to be a basis when their coefficient matrix is singular.

## Solution

The coefficient vectors in the basis $1, x, x^2$ are $(1, -3, 2)$, $(1, 1, 4)$, $(1, -7, 0)$. The determinant is
$$\begin{vmatrix} 1 & -3 & 2 \\ 1 & 1 & 4 \\ 1 & -7 & 0 \end{vmatrix} = 0,$$
so the polynomials are linearly dependent and do not form a basis for the three-dimensional space $P_2$.
