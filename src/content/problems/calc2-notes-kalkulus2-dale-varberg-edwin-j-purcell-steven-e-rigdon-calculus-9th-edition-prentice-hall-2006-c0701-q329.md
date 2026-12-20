---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q329"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 28
question_label: "14.2 Exercise 28"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q329.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A squirrel weighing 1.2 pounds climbed a cylindrical tree by following the helical path $x = \cos t$, $y = \sin t$, $z = 4t$, $0 \le t \le 8\pi$ (distance measured in feet). How much work did it do? Use a line integral, but then think of a trivial way to answer this question.

## Hint

The squirrel works against gravity, so the relevant force is $-1.2\mathbf{k}$ (or the work done equals $1.2$ times the height climbed).

## Solution

The gravitational force is $\mathbf{F} = -1.2\mathbf{k}$. Along the helix, $d\mathbf{r} = (-\sin t\,\mathbf{i} + \cos t\,\mathbf{j} + 4\mathbf{k})\,dt$, so
$$\int_C \mathbf{F}\cdot d\mathbf{r} = \int_0^{8\pi} -1.2\cdot 4\,dt = -38.4\pi.$$
This is the work done by gravity. The work the squirrel does against gravity is $+38.4\pi \approx 120.6$ foot-pounds.

Trivial way: the work equals weight times the vertical distance climbed, $1.2\cdot(8\pi\cdot 4) = 38.4\pi$, since the horizontal part of the motion does not change the height.
