---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q65.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: true
---

## Problem

Find the coefficients $a$, $b$, $c$, and $d$ so that the curve shown in the accompanying figure is the graph of the equation $y = ax^3 + bx^2 + cx + d$.

![Cubic curve through the labeled points (0,10), (1,7), (3,-11), and (4,-14)](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q65-fig1.svg)

## Hint

Each labeled point is one equation in $a$, $b$, $c$, $d$. The point with $x = 0$ gives $d$ immediately.

## Solution

Substituting the four points:
$$\begin{aligned} d &= 10 \\ a + b + c + d &= 7 \\ 27a + 9b + 3c + d &= -11 \\ 64a + 16b + 4c + d &= -14 \end{aligned}$$
With $d = 10$ the last three become
$$a + b + c = -3, \qquad 9a + 3b + c = -7, \qquad 16a + 4b + c = -6.$$
Subtracting consecutive equations: $8a + 2b = -4$, i.e. $4a + b = -2$, and $7a + b = 1$. Subtracting these gives $3a = 3$, so $a = 1$, $b = -6$, and $c = -3 - a - b = 2$. Hence
$$y = x^3 - 6x^2 + 2x + 10.$$