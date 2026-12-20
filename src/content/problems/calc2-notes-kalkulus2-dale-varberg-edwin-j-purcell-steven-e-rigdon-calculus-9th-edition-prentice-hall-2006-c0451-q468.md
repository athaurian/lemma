---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q468"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 3
question_label: "9.7 Exercise 3"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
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

$$f(x) = \frac{1}{(1-x)^3}$$

## Hint

Differentiate the geometric series twice.

## Solution

Start from the geometric series $\frac{1}{1-x} = \sum_{n=0}^{\infty} x^n$ for $|x| < 1$. Differentiating twice,
$$\frac{2}{(1-x)^3} = \sum_{n=2}^{\infty} n(n-1)x^{n-2}.$$
Hence
$$f(x) = \frac{1}{(1-x)^3} = \boxed{\sum_{n=0}^{\infty} \frac{(n+1)(n+2)}{2}\,x^n} = 1 + 3x + 6x^2 + 10x^3 + \cdots$$
The radius is unchanged by differentiation, so $\boxed{R = 1}$.
