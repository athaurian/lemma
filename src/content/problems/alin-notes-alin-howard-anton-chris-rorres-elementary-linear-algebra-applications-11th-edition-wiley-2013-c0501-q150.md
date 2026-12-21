---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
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

Find a determinant equation for the parabola of the form
\[c_1y + c_2x^2 + c_3x + c_4 = 0\]
that passes through three given noncollinear points in the plane.

## Hint

Substitute the three points into the general equation. A nontrivial choice of $c_1, \dots, c_4$ exists exactly when a $4 \times 4$ determinant vanishes.

## Solution

The three points must satisfy
\[c_1y_i + c_2x_i^2 + c_3x_i + c_4 = 0, \qquad i = 1, 2, 3,\]
and the general point $(x,y)$ must satisfy the same equation. This is a homogeneous linear system in $(c_1, c_2, c_3, c_4)$ with four equations (including the general one), and it has a nontrivial solution exactly when
\[\begin{vmatrix} y & x^2 & x & 1 \\ y_1 & x_1^2 & x_1 & 1 \\ y_2 & x_2^2 & x_2 & 1 \\ y_3 & x_3^2 & x_3 & 1 \end{vmatrix} = 0.\]
The determinant vanishes at each given point (two rows coincide), and for three noncollinear points the system has a one-dimensional solution space, so it is the equation of the parabola through them.
