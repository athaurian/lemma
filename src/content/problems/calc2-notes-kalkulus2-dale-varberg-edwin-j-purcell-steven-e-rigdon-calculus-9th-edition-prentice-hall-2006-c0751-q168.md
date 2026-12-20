---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q168"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 4
question_label: "15.1 Exercise 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q168.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 787)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, solve each differential equation.

$y'' - 3y' - 10y = 0$; $y = 1$, $y' = 10$ at $x = 0$

## Hint

Roots are $5$ and $-2$.

## Solution

The auxiliary equation is $r^2 - 3r - 10 = (r - 5)(r + 2) = 0$, so $y = C_1e^{5x} + C_2e^{-2x}$.

The conditions give $C_1 + C_2 = 1$ and $5C_1 - 2C_2 = 10$. Solving, $C_1 = \frac{12}{7}$, $C_2 = -\frac{5}{7}$, hence
$$y = \frac{12e^{5x} - 5e^{-2x}}{7}.$$
