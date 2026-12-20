---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q312"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q312.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

Find the formula for the amount $E(x)$ by which a number $x$ exceeds its square. Plot a graph of $E(x)$ for $0 \le x \le 1$. Use the graph to estimate the positive number less than or equal to 1 that exceeds its square by the maximum amount.

## Hint

Write $E(x) = x - x^{2}$, a downward parabola, and locate its vertex.

## Solution

The amount by which $x$ exceeds its square is

$$E(x) = x - x^{2}, \qquad 0 \le x \le 1$$

This is a downward-opening parabola with $x$-intercepts $0$ and $1$ and vertex halfway between them, at $x = \frac{1}{2}$, where $E\left(\frac{1}{2}\right) = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}$.

Graph: on $[0, 1]$ the curve rises from $(0, 0)$ to the peak $\left(\frac{1}{2}, \frac{1}{4}\right)$ and falls back to $(1, 0)$.

The positive number at most $1$ that exceeds its square by the maximum amount is $x = \frac{1}{2}$, with maximum excess $\frac{1}{4}$.
