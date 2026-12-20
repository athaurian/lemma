---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q064"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 24
question_label: "9.9 Exercise 24"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q064.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-28, plot on the same axes the given function along with the Maclaurin polynomials of orders 1, 2, 3, and 4.

$$e^{\sin x}$$

## Hint

Compose the series of $\sin x$ with $e^u=1+u+u^2/2+u^3/6+u^4/24$.

## Solution

The Maclaurin series begins

$$e^{\sin x} = 1 + x + \frac{x^2}{2} - \frac{x^4}{8} + \cdots$$

so the four polynomials are

$$P_1(x)=1+x,\quad P_2(x)=P_3(x)=1+x+\frac{x^2}{2},\quad P_4(x)=1+x+\frac{x^2}{2}-\frac{x^4}{8}.$$

Plotted on the same axes: $P_1$ is the tangent line $y=1+x$, $P_2=P_3$ is the parabola matching the function to second order (the $x^3$ coefficient is $0$), and $P_4$ bends down with a negative quartic term. The function is bounded, between $e^{-1}$ and $e$, while the polynomials grow.
