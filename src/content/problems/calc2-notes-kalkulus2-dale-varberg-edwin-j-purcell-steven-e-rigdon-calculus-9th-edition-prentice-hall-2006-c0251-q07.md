---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 43
question_label: "4.3 Exercise 43"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 43-48, use a graphing calculator to graph each integrand. Then use the Boundedness Property (Theorem C) to find a lower bound and an upper bound for each definite integral.

$$\int_0^4 (5 + x^3)\,dx$$

## Hint

On $[0,4]$ the integrand $5 + x^3$ increases from $5$ to $69$, so Theorem C gives $(4 - 0)\cdot 5 \le \int \le (4 - 0)\cdot 69$.

## Solution

The integrand $f(x) = 5 + x^3$ increases on $[0,4]$, so its minimum is $f(0) = 5$ and its maximum is $f(4) = 5 + 64 = 69$.

By the Boundedness Property (Theorem C), with $m = 5$, $M = 69$, $a = 0$, $b = 4$:
$$4 \cdot 5 \le \int_0^4 (5 + x^3)\,dx \le 4 \cdot 69,$$
that is, a lower bound $\boxed{20}$ and an upper bound $\boxed{276}$.

(For reference, the exact value is $\left[5x + \frac{x^4}{4}\right]_0^4 = 20 + 64 = 84$, comfortably inside the bounds.)
