---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 44
question_label: "4.3 Exercise 44"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 43-48, use a graphing calculator to graph each integrand. Then use the Boundedness Property (Theorem C) to find a lower bound and an upper bound for each definite integral.

$$\int_2^4 (x + 6)^5\,dx$$

## Hint

On $[2,4]$ the integrand $(x + 6)^5$ runs from $8^5$ to $10^5$, and the interval has length $2$.

## Solution

The integrand $f(x) = (x + 6)^5$ increases on $[2,4]$, so $m = f(2) = 8^5 = 32768$ and $M = f(4) = 10^5 = 100000$.

Theorem C with $b - a = 2$ gives
$$2 \cdot 32768 \le \int_2^4 (x + 6)^5\,dx \le 2 \cdot 100000,$$
that is, a lower bound $\boxed{65536}$ and an upper bound $\boxed{200000}$.

(For reference, the exact value is $\left[\frac{(x+6)^6}{6}\right]_2^4 = \frac{10^6 - 8^6}{6} = 122976$, inside the bounds.)
