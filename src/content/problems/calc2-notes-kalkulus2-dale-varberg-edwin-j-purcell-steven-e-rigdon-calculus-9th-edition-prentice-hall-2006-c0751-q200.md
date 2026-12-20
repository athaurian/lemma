---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q200"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 6
question_label: "15.2 Exercise 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q200.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, use the method of undetermined coefficients to solve each differential equation.

$y'' + 6y' + 9y = 2e^{-x}$

## Hint

Try $y_p = Ae^{-x}$.

## Solution

The homogeneous solution is $y_h = (C_1 + C_2x)e^{-3x}$. With $y_p = Ae^{-x}$,
$$(1 - 6 + 9)Ae^{-x} = 4Ae^{-x} = 2e^{-x},$$
so $A = \frac{1}{2}$ and
$$y = (C_1 + C_2x)e^{-3x} + \frac{e^{-x}}{2}.$$
