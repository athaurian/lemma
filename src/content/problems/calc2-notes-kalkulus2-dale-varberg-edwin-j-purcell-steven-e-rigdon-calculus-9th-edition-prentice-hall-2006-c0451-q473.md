---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q473"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 8
question_label: "9.7 Exercise 8"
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

$$f(x) = \frac{x^3}{2-x^3}$$

## Hint

Recognize a geometric series in a power of $x$.

## Solution

Factor out $2$:
$$f(x) = \frac{x^3}{2}\cdot\frac{1}{1-\frac{x^3}{2}} = \frac{x^3}{2}\sum_{n=0}^{\infty}\left(\frac{x^3}{2}\right)^n = \boxed{\sum_{n=0}^{\infty} \frac{x^{3n+3}}{2^{n+1}}}.$$
The series converges when $\left|\frac{x^3}{2}\right| < 1$, that is $|x| < 2^{1/3}$: $\boxed{R = 2^{1/3} = \sqrt[3]{2}}$.
