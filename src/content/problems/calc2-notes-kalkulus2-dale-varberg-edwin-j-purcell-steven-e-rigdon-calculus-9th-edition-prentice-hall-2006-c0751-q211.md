---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q211"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 17
question_label: "15.2 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q211.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

Solve each differential equation by variation of parameters.

Solve by variation of parameters: $y'' - 3y' + 2y = 5x + 2$

## Hint

Fundamental solutions are $e^x$ and $e^{2x}$, with Wronskian $W = e^{3x}$.

## Solution

The homogeneous solutions are $u_1 = e^x$, $u_2 = e^{2x}$, with $W = e^{3x}$. Then
$$v_1 = -\int\frac{u_2 k}{W}dx = -\int (5x + 2)e^{-x}\,dx = (5x + 7)e^{-x},$$
$$v_2 = \int\frac{u_1 k}{W}dx = \int (5x + 2)e^{-2x}\,dx = -\left(\frac{5x}{2} + \frac{9}{4}\right)e^{-2x}.$$
So $y_p = v_1u_1 + v_2u_2 = \frac{5x}{2} + \frac{19}{4}$ and
$$y = C_1e^x + C_2e^{2x} + \frac{5x}{2} + \frac{19}{4}.$$
