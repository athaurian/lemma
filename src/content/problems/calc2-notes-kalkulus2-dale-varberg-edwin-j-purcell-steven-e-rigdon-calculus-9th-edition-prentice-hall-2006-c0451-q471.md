---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q471"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 6
question_label: "9.7 Exercise 6"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 496)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the power series representation for $f(x)$ and specify the radius of convergence. Each is somehow related to a geometric series (see Examples 1 and 2).

$$f(x) = \frac{1}{3+2x}$$

## Hint

Put the function in the form $\frac{c}{1 - r x}$ and expand geometrically.

## Solution

Factor out $3$:
$$f(x) = \frac13\cdot\frac{1}{1+\frac{2x}{3}} = \frac13\sum_{n=0}^{\infty}\left(-\frac{2x}{3}\right)^n = \boxed{\sum_{n=0}^{\infty} \frac{(-1)^n 2^n}{3^{n+1}}\, x^n}.$$
The ratio limit is $\left|\frac{2x}{3}\right|$, so the series converges for $|x| < \frac32$: $\boxed{R = \frac32}$.
