---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 117
question_label: "3"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the following polynomials form a basis for $P_2$.
$$x^2 + 1, \quad x^2 - 1, \quad 2x - 1$$

## Hint

Use coefficient vectors in the basis $1, x, x^2$ and show they are linearly independent.

## Solution

The coordinate vectors in the basis $1, x, x^2$ are $(1, 0, 1)$, $(-1, 0, 1)$, $(-1, 2, 0)$. Their determinant is
$$\begin{vmatrix} 1 & 0 & 1 \\ -1 & 0 & 1 \\ -1 & 2 & 0 \end{vmatrix} = -4 \neq 0,$$
so the three polynomials are linearly independent. Since $\dim P_2 = 3$, they form a basis.
