---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q483"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 18
question_label: "9.7 Exercise 18"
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

$$f(x) = e^x \tan^{-1} x$$

## Hint

Multiply the known series and collect the coefficient of each power.

## Solution

Multiply the series
$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots, \qquad \tan^{-1}x = x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots$$
Collecting terms of equal degree,
$$f(x) = \boxed{x + x^2 + \frac{x^3}{6} - \frac{x^4}{6} + \frac{3x^5}{40} + \cdots}$$
Indeed, the $x$ term is $x$, the $x^2$ term is $x\cdot x$, and the $x^3$ coefficient is $\frac12 - \frac13 = \frac16$, coming from $\frac{x^2}{2}\cdot x$ and $1\cdot\left(-\frac{x^3}{3}\right)$. The radius of convergence is $1$, limited by the singularities of $\tan^{-1}x$ at $x = \pm i$.
