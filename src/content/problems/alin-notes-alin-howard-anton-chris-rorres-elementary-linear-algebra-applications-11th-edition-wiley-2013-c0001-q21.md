---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 24 / book p. 10)"
rubric_files: []
has_diagram: true
---

## Problem

The curve $y = ax^2 + bx + c$ shown in the accompanying figure passes through the points $(x_1, y_1)$, $(x_2, y_2)$, and $(x_3, y_3)$. Show that the coefficients $a$, $b$, and $c$ form a solution of the system of linear equations whose augmented matrix is

$$\begin{bmatrix} x_1^2 & x_1 & 1 & y_1 \\ x_2^2 & x_2 & 1 & y_2 \\ x_3^2 & x_3 & 1 & y_3 \end{bmatrix}$$

![Parabola y = ax^2 + bx + c passing through three labeled points](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q21-fig1.svg)

## Hint

A point lies on the curve exactly when its coordinates satisfy the curve's equation. Write that condition for each of the three points.

## Solution

The point $(x_i, y_i)$ lies on $y = ax^2 + bx + c$ exactly when
$$a x_i^2 + b x_i + c = y_i.$$
Writing this equation for $i = 1, 2, 3$ gives the system
$$\begin{aligned} x_1^2 a + x_1 b + c &= y_1 \\ x_2^2 a + x_2 b + c &= y_2 \\ x_3^2 a + x_3 b + c &= y_3 \end{aligned}$$
whose augmented matrix is exactly the one displayed. So any triple $(a, b, c)$ for which the curve passes through the three points is a solution of that system.