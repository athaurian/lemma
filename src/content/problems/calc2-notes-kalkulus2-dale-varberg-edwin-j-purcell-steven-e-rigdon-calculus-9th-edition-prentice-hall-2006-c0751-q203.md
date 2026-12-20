---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q203"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 9
question_label: "15.2 Exercise 9"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q203.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, use the method of undetermined coefficients to solve each differential equation.

$y'' - y' - 2y = 2\sin x$

## Hint

Try $y_p = A\cos x + B\sin x$.

## Solution

The homogeneous solution is $y_h = C_1e^{2x} + C_2e^{-x}$. With $y_p = A\cos x + B\sin x$,
$$y_p'' - y_p' - 2y_p = (-3A - B)\cos x + (A - 3B)\sin x = 2\sin x.$$
So $-3A - B = 0$ and $A - 3B = 2$, giving $A = \frac{1}{5}$, $B = -\frac{3}{5}$, and
$$y = C_1e^{2x} + C_2e^{-x} + \frac{\cos x}{5} - \frac{3\sin x}{5}.$$
