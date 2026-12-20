---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q181"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 17
question_label: "15.1 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q181.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 787)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, solve each differential equation.

Solve $y'' - 4y = 0$ and express your answer in terms of the hyperbolic functions $\cosh$ and $\sinh$.

## Hint

Use $\cosh 2x = (e^{2x} + e^{-2x})/2$ and $\sinh 2x = (e^{2x} - e^{-2x})/2$.

## Solution

From $r^2 - 4 = 0$, the general solution is $y = C_1e^{2x} + C_2e^{-2x}$. Since
$$e^{2x} = \cosh 2x + \sinh 2x, \qquad e^{-2x} = \cosh 2x - \sinh 2x,$$
this is the same family as
$$y = A\cosh 2x + B\sinh 2x.$$
