---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 47
question_label: "4.3 Exercise 47"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 43-48, use a graphing calculator to graph each integrand. Then use the Boundedness Property (Theorem C) to find a lower bound and an upper bound for each definite integral.

$$\int_{4\pi}^{8\pi} \left(5 + \frac{1}{20}\sin^2 x\right)\,dx$$

## Hint

Since $0 \le \sin^2 x \le 1$, the integrand lies between $5$ and $101/20$, and the interval has length $4\pi$.

## Solution

Since $0 \le \sin^2 x \le 1$, the integrand satisfies
$$5 \le 5 + \frac{1}{20}\sin^2 x \le 5 + \frac{1}{20} = \frac{101}{20}.$$
Theorem C with $b - a = 4\pi$ gives
$$4\pi \cdot 5 \le \int_{4\pi}^{8\pi} \left(5 + \frac{1}{20}\sin^2 x\right)\,dx \le 4\pi \cdot \frac{101}{20},$$
that is, a lower bound $\boxed{20\pi}$ and an upper bound $\boxed{\frac{101\pi}{5}}$.

(For reference, the exact value is $20\pi + \frac{\pi}{10} = \frac{201\pi}{10}$, inside the bounds.)
