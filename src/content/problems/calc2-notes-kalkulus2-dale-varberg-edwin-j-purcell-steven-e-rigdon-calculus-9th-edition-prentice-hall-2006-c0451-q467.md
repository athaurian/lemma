---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q467"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 2
question_label: "9.7 Exercise 2"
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

$$f(x) = \frac{1}{(1+x)^2}$$ Hint: Differentiate Problem 1.

## Hint

Differentiate the series of Problem 1.

## Solution

From Problem 1, $\frac{1}{1+x} = \sum_{n=0}^{\infty}(-1)^n x^n$ for $|x| < 1$. Differentiate term by term:
$$-\frac{1}{(1+x)^2} = \sum_{n=1}^{\infty} (-1)^n n x^{n-1},$$
so
$$f(x) = \frac{1}{(1+x)^2} = \boxed{\sum_{n=0}^{\infty} (-1)^n (n+1) x^n} = 1 - 2x + 3x^2 - 4x^3 + \cdots$$
Differentiation preserves the radius, so $\boxed{R = 1}$.
