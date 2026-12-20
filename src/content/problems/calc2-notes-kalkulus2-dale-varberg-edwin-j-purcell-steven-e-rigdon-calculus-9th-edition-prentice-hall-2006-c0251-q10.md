---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 46
question_label: "4.3 Exercise 46"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 43-48, use a graphing calculator to graph each integrand. Then use the Boundedness Property (Theorem C) to find a lower bound and an upper bound for each definite integral.

$$\int_{10}^{20} \left(1 + \frac{1}{x}\right)^5\,dx$$

## Hint

On $[10,20]$ the integrand decreases, so its maximum is $(11/10)^5$ at $x = 10$ and its minimum is $(21/20)^5$ at $x = 20$.

## Solution

The integrand $f(x) = \left(1 + \frac1x\right)^5$ decreases on $[10,20]$, so
$$M = f(10) = \left(\frac{11}{10}\right)^5 = \frac{161051}{100000}, \qquad m = f(20) = \left(\frac{21}{20}\right)^5 = \frac{4084101}{3200000}.$$
Theorem C with $b - a = 10$ gives
$$10 \cdot \frac{4084101}{3200000} \le \int_{10}^{20} \left(1 + \frac1x\right)^5\,dx \le 10 \cdot \frac{161051}{100000},$$
that is, a lower bound $\boxed{\approx 12.763}$ and an upper bound $\boxed{16.1051}$.

(For reference, the exact value is $5\ln 2 + \frac{4046969}{384000} \approx 14.004$, inside the bounds.)
