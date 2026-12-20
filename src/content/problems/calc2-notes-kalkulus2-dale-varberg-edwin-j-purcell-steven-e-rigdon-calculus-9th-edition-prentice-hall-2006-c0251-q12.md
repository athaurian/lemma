---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 48
question_label: "4.3 Exercise 48"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 43-48, use a graphing calculator to graph each integrand. Then use the Boundedness Property (Theorem C) to find a lower bound and an upper bound for each definite integral.

$$\int_{0.2}^{0.4} (0.002 + 0.0001\cos^2 x)\,dx$$

## Hint

$\cos^2 x$ decreases on $[0.2, 0.4]$, so the integrand is largest at $x = 0.2$ and smallest at $x = 0.4$, and the interval has length $0.2$.

## Solution

On $[0.2,0.4]$ the function $\cos^2 x$ is decreasing, so the integrand $f(x) = 0.002 + 0.0001\cos^2 x$ has
$$M = f(0.2) = 0.002 + 0.0001\cos^2(0.2), \qquad m = f(0.4) = 0.002 + 0.0001\cos^2(0.4).$$
Theorem C with $b - a = 0.2$ gives
$$0.2\,(0.002 + 0.0001\cos^2 0.4) \le \int_{0.2}^{0.4} (0.002 + 0.0001\cos^2 x)\,dx \le 0.2\,(0.002 + 0.0001\cos^2 0.2),$$
so a lower bound is $\boxed{\approx 0.000417}$ and an upper bound is $\boxed{\approx 0.000419}$.

(For reference, the exact value is $\frac{41}{100000} + \frac{\sin 0.8 - \sin 0.4}{40000} \approx 0.000418$, inside the bounds.)
