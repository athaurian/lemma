---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q158"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q158.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Find the value of $k$ that makes $f(x) = kx(5 - x)$, $0 \le x \le 5$, a valid PDF. *Hint:* The PDF must integrate to 1.

## Hint

Compute $\int_0^5 x(5 - x)\,dx$ and choose $k$ so that $k$ times it equals 1.

## Solution

A valid PDF must have total integral 1:
$$\int_0^5 x(5 - x)\,dx = \int_0^5 (5x - x^2)\,dx = \left[\frac{5x^2}{2} - \frac{x^3}{3}\right]_0^5 = \frac{125}{2} - \frac{125}{3} = \frac{125}{6}.$$
So
$$k\cdot\frac{125}{6} = 1 \quad \Rightarrow \quad k = \frac{6}{125}.$$
The function is nonnegative on $[0, 5]$ for this $k$, so it is a valid PDF.

$$\boxed{k = \frac{6}{125}}$$
