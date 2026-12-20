---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q386"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 29
question_label: "4.3 Exercise 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q386.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-32, find the interval(s) on which the graph of $y = f(x)$, $x \ge 0$, is (a) increasing and (b) concave up.

$f(x) = \int_0^x \cos u\,du$

## Hint

$f(x) = \sin x$.

## Solution

$f(x) = \sin x$, so
$$f'(x) = \cos x \ge 0 \text{ on } \left(0, \frac\pi2\right) \cup \left(\frac{3\pi}2, \frac{5\pi}2\right) \cup \cdots$$
Hence $f$ is increasing on $\left(0,\frac\pi2\right)$, $\left(\frac{3\pi}2,\frac{5\pi}2\right)$, and every interval $(2k\pi - \frac\pi2, 2k\pi + \frac\pi2)$ with $k \ge 1$.

$f''(x) = -\sin x > 0$ when $\sin x < 0$, i.e. on $(\pi, 2\pi), (3\pi, 4\pi), \ldots$; so $f$ is concave up on $(\pi + 2k\pi, 2\pi + 2k\pi)$, $k \ge 0$.
