---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 118
question_label: "4"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q118.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the following polynomials form a basis for $P_3$.
$$1 + x, \quad 1 - x, \quad 1 - x^2, \quad 1 - x^3$$

## Hint

Coefficient vectors in $1, x, x^2, x^3$ form a $4 \times 4$ matrix.

## Solution

The coefficient vectors are $(1, 1, 0, 0)$, $(1, -1, 0, 0)$, $(1, 0, -1, 0)$, $(1, 0, 0, -1)$. The determinant of the matrix with these as rows is $-2 \neq 0$, so the four polynomials are linearly independent. Since $\dim P_3 = 4$, they form a basis.
