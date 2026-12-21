---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q145.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Alter Equation (11) so that it determines the plane that passes through the origin and is parallel to the plane that passes through three specified noncollinear points.

(b) Find the two planes described in part (a) corresponding to the triplets of points in Exercises 4(a) and 4(b).

## Hint

A parallel plane has the same normal vector. In the determinant of Equation (11), the last entry of the first row produces the constant term, so replace it by $0$.

## Solution

(a) Equation (11) expands to $c_1x + c_2y + c_3z + c_4 = 0$. The plane through the origin with the same normal is $c_1x + c_2y + c_3z = 0$, which is obtained by replacing the first row $(x, y, z, 1)$ of the determinant by $(x, y, z, 0)$:
\[\begin{vmatrix} x & y & z & 0 \\ x_1 & y_1 & z_1 & 1 \\ x_2 & y_2 & z_2 & 1 \\ x_3 & y_3 & z_3 & 1 \end{vmatrix} = 0.\]

(b) For Exercise 4(a), the plane through the points is $x + 2y + z = 0$, which already passes through the origin, so both planes coincide:
\[x + 2y + z = 0.\]
For Exercise 4(b), the plane is $x - y + 2z - 1 = 0$, so the parallel plane through the origin is
\[x - y + 2z = 0.\]
