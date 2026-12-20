---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q482"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 17
question_label: "9.7 Exercise 17"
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

$$f(x) = e^{-x}\cdot\frac{1}{1-x}$$

## Hint

Multiply the known series and collect the coefficient of each power.

## Solution

Multiply the two known series:
$$e^{-x} = \sum_{k=0}^{\infty}\frac{(-1)^k x^k}{k!}, \qquad \frac{1}{1-x} = \sum_{j=0}^{\infty} x^j.$$
The coefficient of $x^n$ in the product is the sum over $k + j = n$, that is $j = n - k$:
$$f(x) = \sum_{n=0}^{\infty}\left(\sum_{k=0}^{n}\frac{(-1)^k}{k!}\right)x^n = \boxed{1 + \frac{x^2}{2} + \frac{x^3}{3} + \frac{3x^4}{8} + \frac{11x^5}{30} + \cdots}$$
Both factors are valid for $|x| < 1$, and the product series converges there too.
