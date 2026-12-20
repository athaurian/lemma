---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q204"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 10
question_label: "15.2 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q204.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, use the method of undetermined coefficients to solve each differential equation.

$y'' + 4y' = \cos x$

## Hint

Try $y_p = A\cos x + B\sin x$.

## Solution

The homogeneous solution is $y_h = C_1 + C_2e^{-4x}$. With $y_p = A\cos x + B\sin x$,
$$y_p'' + 4y_p' = (-A + 4B)\cos x + (-B - 4A)\sin x = \cos x.$$
So $-A + 4B = 1$ and $-4A - B = 0$, giving $A = -\frac{1}{17}$, $B = \frac{4}{17}$, and
$$y = C_1 + C_2e^{-4x} - \frac{\cos x}{17} + \frac{4\sin x}{17}.$$
