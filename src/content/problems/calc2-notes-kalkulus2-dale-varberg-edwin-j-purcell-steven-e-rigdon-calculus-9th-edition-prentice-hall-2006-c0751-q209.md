---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q209"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 15
question_label: "15.2 Exercise 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q209.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

$y'' - 5y' + 6y = 2e^x$; $y = 1$, $y' = 0$ when $x = 0$

## Hint

$y_p = e^x$, then fit the homogeneous constants to the initial conditions.

## Solution

The homogeneous solution is $y_h = C_1e^{2x} + C_2e^{3x}$, and $y_p = e^x$ (since $(1-5+6)A = 2$ gives $A = 1$). So $y = C_1e^{2x} + C_2e^{3x} + e^x$.

The conditions give $C_1 + C_2 + 1 = 1$ and $2C_1 + 3C_2 + 1 = 0$, so $C_1 = 1$, $C_2 = -1$ and
$$y = e^{2x} - e^{3x} + e^x.$$
