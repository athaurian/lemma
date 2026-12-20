---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q208"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 14
question_label: "15.2 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q208.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

$y'' + y' = e^x + 3x$

## Hint

Use superposition: $Ae^x$ and a quadratic for $3x$.

## Solution

The homogeneous solution is $y_h = C_1 + C_2e^{-x}$.

For $e^x$, try $Ae^x$: $2A = 1$, so $A = \frac{1}{2}$. For $3x$, try $Bx^2 + Cx$: $2B + 2Bx + C = 3x$, so $B = \frac{3}{2}$, $C = -3$. Hence
$$y = C_1 + C_2e^{-x} + \frac{e^x}{2} + \frac{3x^2}{2} - 3x.$$
