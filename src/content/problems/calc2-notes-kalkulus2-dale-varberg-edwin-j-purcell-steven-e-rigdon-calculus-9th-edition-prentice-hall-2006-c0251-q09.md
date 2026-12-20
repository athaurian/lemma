---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q09"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 45
question_label: "4.3 Exercise 45"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 43-48, use a graphing calculator to graph each integrand. Then use the Boundedness Property (Theorem C) to find a lower bound and an upper bound for each definite integral.

$$\int_1^5 \left(3 + \frac{2}{x}\right)\,dx$$

## Hint

$3 + 2/x$ is decreasing on $[1,5]$, so its maximum is $5$ at $x = 1$ and its minimum is $17/5$ at $x = 5$.

## Solution

The integrand $f(x) = 3 + \frac2x$ decreases on $[1,5]$, so $M = f(1) = 5$ and $m = f(5) = 3 + \frac25 = \frac{17}{5}$.

Theorem C with $b - a = 4$ gives
$$4 \cdot \frac{17}{5} \le \int_1^5 \left(3 + \frac2x\right)\,dx \le 4 \cdot 5,$$
that is, a lower bound $\boxed{\frac{68}{5}}$ and an upper bound $\boxed{20}$.

(For reference, the exact value is $[3x + 2\ln x]_1^5 = 12 + 2\ln 5 \approx 15.22$, inside the bounds.)
