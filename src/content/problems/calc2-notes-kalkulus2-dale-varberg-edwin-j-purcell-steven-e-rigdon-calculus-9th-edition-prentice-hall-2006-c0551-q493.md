---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q493"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 40
question_label: "11.5 Exercise 40"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q493.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 39 and 40, $\mathbf{F}(t) = \mathbf{f}(u(t))$. Find $\mathbf{F}'(t)$ in terms of $t$.

40. $\mathbf{f}(u) = u^2\mathbf{i} + \sin^2 u\,\mathbf{j}$ and $u(t) = \tan t$

## Hint

Use the chain rule $\mathbf{F}'(t) = u'(t)\,\mathbf{f}'(u(t))$.

## Solution

$u' = \sec^2 t$, $\mathbf{f}'(u) = 2u\,\mathbf{i} + 2\sin u\cos u\,\mathbf{j} = 2u\,\mathbf{i} + \sin 2u\,\mathbf{j}$, and $u = \tan t$, so

$$\mathbf{F}'(t) = \sec^2 t\left(2\tan t\,\mathbf{i} + \sin(2\tan t)\,\mathbf{j}\right).$$