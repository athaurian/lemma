---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q492"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 39
question_label: "11.5 Exercise 39"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q492.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 39 and 40, $\mathbf{F}(t) = \mathbf{f}(u(t))$. Find $\mathbf{F}'(t)$ in terms of $t$.

39. $\mathbf{f}(u) = \cos u\,\mathbf{i} + e^{3u}\mathbf{j}$ and $u(t) = 3t^2 - 4$

## Hint

Use the chain rule $\mathbf{F}'(t) = u'(t)\,\mathbf{f}'(u(t))$.

## Solution

$u'(t) = 6t$, $\mathbf{f}'(u) = -\sin u\,\mathbf{i} + 3e^{3u}\mathbf{j}$, and $u = 3t^2 - 4$, so

$$\mathbf{F}'(t) = -6t\sin(3t^2 - 4)\,\mathbf{i} + 18t\,e^{3(3t^2 - 4)}\,\mathbf{j}.$$