---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q202"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 8
question_label: "15.2 Exercise 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q202.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, use the method of undetermined coefficients to solve each differential equation.

$y'' + 2y' + y = 3e^{-2x}$

## Hint

Try $y_p = Ae^{-2x}$.

## Solution

The homogeneous solution is $y_h = (C_1 + C_2x)e^{-x}$. With $y_p = Ae^{-2x}$,
$$(4 - 4 + 1)Ae^{-2x} = Ae^{-2x} = 3e^{-2x},$$
so $A = 3$ and
$$y = (C_1 + C_2x)e^{-x} + 3e^{-2x}.$$
