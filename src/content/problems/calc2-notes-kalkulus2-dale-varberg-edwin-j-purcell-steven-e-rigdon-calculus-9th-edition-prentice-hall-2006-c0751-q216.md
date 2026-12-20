---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q216"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 22
question_label: "15.2 Exercise 22"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q216.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

Solve each differential equation by variation of parameters.

Solve by variation of parameters: $y'' - 5y' + 6y = 2e^x$

## Hint

Fundamental solutions are $e^{2x}$ and $e^{3x}$, with $W = e^{5x}$.

## Solution

The homogeneous solutions are $u_1 = e^{2x}$, $u_2 = e^{3x}$, with $W = e^{5x}$. Then
$$v_1 = -\int\frac{e^{3x}\cdot 2e^x}{e^{5x}}dx = -2\int e^{-x}dx = 2e^{-x}, \qquad v_2 = \int\frac{e^{2x}\cdot 2e^x}{e^{5x}}dx = 2\int e^{-2x}dx = -e^{-2x}.$$
So $y_p = 2e^x - e^x = e^x$ and
$$y = C_1e^{2x} + C_2e^{3x} + e^x.$$
