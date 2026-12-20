---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q449"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 21
question_label: "12.4 Exercise 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q449.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find parametric equations of the line tangent to the surface $z = y^2+x^3y$ at the point $(2,1,9)$ whose projection on the $xy$-plane is

(a) parallel to the $x$-axis;

(b) parallel to the $y$-axis;

(c) parallel to the line $x = y$.

## Hint

If the projection has direction $(u,v)$, the tangent line has direction $(u, v, u z_x + v z_y)$.

## Solution

At $(2,1)$: $z_x = 3x^2y = 12$ and $z_y = 2y+x^3 = 10$. The point is $(2,1,9)$.

(a) Projection direction $(1,0)$:

$$x = 2+t, \quad y = 1, \quad z = 9+12t.$$

(b) Projection direction $(0,1)$:

$$x = 2, \quad y = 1+t, \quad z = 9+10t.$$

(c) Projection direction $(1,1)$:

$$x = 2+t, \quad y = 1+t, \quad z = 9+22t.$$
