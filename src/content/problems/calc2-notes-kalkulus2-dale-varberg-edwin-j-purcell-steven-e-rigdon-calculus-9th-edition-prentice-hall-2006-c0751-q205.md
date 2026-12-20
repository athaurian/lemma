---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q205"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 11
question_label: "15.2 Exercise 11"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q205.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, use the method of undetermined coefficients to solve each differential equation.

$y'' + 4y = 2\cos 2x$

## Hint

$\cos 2x$ is homogeneous, so multiply the trial by $x$.

## Solution

The homogeneous solution is $y_h = C_1\cos 2x + C_2\sin 2x$. Since $\cos 2x$ is homogeneous, try $y_p = x(A\cos 2x + B\sin 2x)$. Then
$$y_p'' + 4y_p = -4A\sin 2x + 4B\cos 2x = 2\cos 2x,$$
so $B = \frac{1}{2}$, $A = 0$, and
$$y = C_1\cos 2x + C_2\sin 2x + \frac{x}{2}\sin 2x.$$
