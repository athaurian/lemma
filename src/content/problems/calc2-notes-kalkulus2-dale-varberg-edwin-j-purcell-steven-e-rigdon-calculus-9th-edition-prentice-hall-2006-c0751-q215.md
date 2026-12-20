---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q215"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 21
question_label: "15.2 Exercise 21"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q215.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

Solve each differential equation by variation of parameters.

Solve by variation of parameters: $y'' - 3y' + 2y = \dfrac{e^x}{e^x + 1}$

## Hint

Fundamental solutions are $e^x$ and $e^{2x}$, with $W = e^{3x}$.

## Solution

The homogeneous solutions are $u_1 = e^x$, $u_2 = e^{2x}$, with $W = e^{3x}$. Then
$$v_1 = -\int\frac{e^{2x}\cdot e^x}{(e^x+1)e^{3x}}dx = -\int\frac{dx}{e^x+1} = -x + \ln(e^x+1),$$
$$v_2 = \int\frac{e^x\cdot e^x}{(e^x+1)e^{3x}}dx = \int\frac{e^{-x}}{e^x+1}dx = -x - e^{-x} + \ln(e^x+1).$$
So $y_p = v_1e^x + v_2e^{2x} = \left(e^x + e^{2x}\right)\left(\ln(e^x+1) - x\right) - e^x$, and dropping the homogeneous term $-e^x$,
$$y = C_1e^x + C_2e^{2x} + \left(e^x + e^{2x}\right)\left(\ln(e^x+1) - x\right).$$
