---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q196"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 2
question_label: "15.2 Exercise 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q196.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, use the method of undetermined coefficients to solve each differential equation.

$y'' + y' - 6y = 2x^2$

## Hint

Try $y_p = Ax^2 + Bx + C$.

## Solution

The homogeneous solution is $y_h = C_1e^{2x} + C_2e^{-3x}$. With $y_p = Ax^2 + Bx + C$,
$$y_p'' + y_p' - 6y_p = -6Ax^2 + (2A - 6B)x + (2A + B - 6C) = 2x^2.$$
So $A = -\frac{1}{3}$, $B = -\frac{1}{9}$, $C = -\frac{7}{54}$, and
$$y = C_1e^{2x} + C_2e^{-3x} - \frac{x^2}{3} - \frac{x}{9} - \frac{7}{54}.$$
