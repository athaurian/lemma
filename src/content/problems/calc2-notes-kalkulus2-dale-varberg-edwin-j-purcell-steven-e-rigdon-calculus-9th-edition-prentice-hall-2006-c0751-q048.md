---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q048"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 17
question_label: "14.4 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the work done by a constant force $\mathbf{F}$ in moving a body around a simple closed curve is $0$.

## Hint

Write $\mathbf{F} = a\mathbf{i} + b\mathbf{j}$ and integrate $dx$ and $dy$ around the closed curve.

## Solution

Let $\mathbf{F} = a\mathbf{i} + b\mathbf{j}$ be constant, and let $C$ be a simple closed curve. Then
$$W = \oint_C \mathbf{F}\cdot d\mathbf{r} = \oint_C (a\,dx + b\,dy) = a\oint_C dx + b\oint_C dy.$$
For a closed curve the net change of both $x$ and $y$ is zero, so $\oint_C dx = \oint_C dy = 0$ and $W = 0$.

Alternatively, a constant field is $\mathbf{F} = \nabla(ax + by)$, so it is conservative and its circulation around every closed path vanishes.
