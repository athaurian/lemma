---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q486"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 21
question_label: "9.7 Exercise 21"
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

In Problems 17-24, use the methods of Example 5 to find power series in $x$ for each function $f$.

$$f(x) = (\tan^{-1} x)(1 + x^2 + x^4)$$

## Hint

Multiply the arctangent series by $1 + x^2 + x^4$.

## Solution

Use $\tan^{-1}x = x - \frac{x^3}{3} + \frac{x^5}{5} - \frac{x^7}{7} + \cdots$ and multiply by $1 + x^2 + x^4$. The coefficient of $x^{2n+1}$ is the sum of the contributions of $x^{2j}$ times the $x^{2(n-j)+1}$ term of the arctangent series, for $j = 0, 1, 2$:
$$f(x) = \sum_{n=0}^{\infty}\left(\sum_{j=0}^{\min(n,2)} \frac{(-1)^{n-j}}{2(n-j)+1}\right)x^{2n+1} = \boxed{x + \frac{2x^3}{3} + \frac{13x^5}{15} - \frac{29x^7}{105} + \cdots}$$
The radius of convergence is $1$.
