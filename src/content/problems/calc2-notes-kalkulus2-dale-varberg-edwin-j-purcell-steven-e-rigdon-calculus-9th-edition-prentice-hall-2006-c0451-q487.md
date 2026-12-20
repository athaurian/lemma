---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q487"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 22
question_label: "9.7 Exercise 22"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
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

In Problems 17-24, use the methods of Example 5 to find power series in $x$ for each function $f$.

$$f(x) = \frac{\tan^{-1} x}{1 + x^2 + x^4}$$

## Hint

Use $1/(1+x^2+x^4) = (1-x^2)/(1-x^6)$.

## Solution

Since $(1 - x^2)(1 + x^2 + x^4) = 1 - x^6$,
$$\frac{1}{1 + x^2 + x^4} = \frac{1 - x^2}{1 - x^6} = (1 - x^2)\left(1 + x^6 + x^{12} + \cdots\right) = 1 - x^2 + x^6 - x^8 + \cdots$$
Multiply by $\tan^{-1}x = x - \frac{x^3}{3} + \frac{x^5}{5} - \frac{x^7}{7} + \cdots$:
$$f(x) = \boxed{x - \frac{4x^3}{3} + \frac{8x^5}{15} + \frac{23x^7}{35} + \cdots}$$
The coefficient of $x^3$ is $-\frac13 - 1 = -\frac43$, of $x^5$ is $\frac15 + \frac13 = \frac{8}{15}$, and of $x^7$ is $-\frac17 - \frac15 + 1 = \frac{23}{35}$. The radius of convergence is $1$.
