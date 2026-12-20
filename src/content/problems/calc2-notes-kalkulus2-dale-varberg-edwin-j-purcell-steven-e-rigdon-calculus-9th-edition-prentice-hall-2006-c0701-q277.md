---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q277"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 8
question_label: "14.1 Exercise 8"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q277.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 743)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-12, find $\nabla f$.

$$f(x,y,z) = \sin(xyz)$$

## Hint

Use the chain rule. The derivative of $\sin u$ is $\cos u$, and $u = xyz$.

## Solution

With $u = xyz$,
$$f_x = yz\cos(xyz), \qquad f_y = xz\cos(xyz), \qquad f_z = xy\cos(xyz).$$
Therefore
$$\nabla f = \cos(xyz)\,(yz\,\mathbf{i} + xz\,\mathbf{j} + xy\,\mathbf{k}).$$
