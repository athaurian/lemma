---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q466"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 1
question_label: "9.7 Exercise 1"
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

$$f(x) = \frac{1}{1+x}$$

## Hint

Write $1/(1+x)$ as a geometric series with ratio $-x$.

## Solution

Write the function as a geometric series with ratio $-x$:
$$f(x) = \frac{1}{1+x} = \frac{1}{1-(-x)} = \sum_{n=0}^{\infty} (-x)^n = \boxed{\sum_{n=0}^{\infty} (-1)^n x^n}.$$
The Ratio Test gives $\lim_{n\to\infty}\left|\frac{x^{n+1}}{x^n}\right| = |x|$, so the radius of convergence is $\boxed{R = 1}$ (the series is $1 - x + x^2 - x^3 + \cdots$).
