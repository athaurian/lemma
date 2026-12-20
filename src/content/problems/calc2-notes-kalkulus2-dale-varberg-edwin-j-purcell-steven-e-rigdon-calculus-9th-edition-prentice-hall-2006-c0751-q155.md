---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q155"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 6
question_label: "Sample Test Problem 6"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q155.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Show that $\int_C y^2\,dx + 2xy\,dy$ is independent of path, and use this to calculate the integral on any path from $(0, 0)$ to $(1, 2)$.

## Hint

Check $M_y = N_x$ and find a potential.

## Solution

Here $M = y^2$ and $N = 2xy$, so $M_y = 2y = N_x$ and the integral is independent of path (Theorem C). Since $y^2\,dx + 2xy\,dy = d(xy^2)$, a potential is $f = xy^2$. Therefore
$$\int_{(0,0)}^{(1,2)} = f(1, 2) - f(0, 0) = \boxed{4}.
