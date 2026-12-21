---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

What does Equation (9) become if the three distinct points are collinear?

## Hint

Look at the coefficient of $x^2 + y^2$ in the expansion of the determinant.

## Solution

Equation (9) is
\[\begin{vmatrix} x^2+y^2 & x & y & 1 \\ x_1^2+y_1^2 & x_1 & y_1 & 1 \\ x_2^2+y_2^2 & x_2 & y_2 & 1 \\ x_3^2+y_3^2 & x_3 & y_3 & 1 \end{vmatrix} = 0.\]
The coefficient of $x^2 + y^2$ is the cofactor of the $(1,1)$ entry, that is,
\[-\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}.\]
When the three points are collinear this determinant is zero, so the quadratic terms disappear and the equation reduces to
\[c_2x + c_3y + c_4 = 0,\]
which is the equation of the line through the three points (each point satisfies it). So the circle degenerates into that line.
