---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q485"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 20
question_label: "9.7 Exercise 20"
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

$$f(x) = \frac{e^x}{1 + \ln(1+x)}$$

## Hint

Expand numerator and denominator, then divide the series.

## Solution

Use
$$e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots, \qquad \ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots,$$
so the denominator is $1 + x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$. Divide the numerator by this series, writing the quotient as $q_0 + q_1 x + q_2 x^2 + \cdots$:

- $q_0 = 1$, and subtracting $1\cdot(1 + x - \frac{x^2}{2} + \cdots)$ leaves $x^2 - \frac{x^3}{6} + \cdots$
- the $x$ coefficient of the remainder is $0$, so $q_1 = 0$
- matching $x^2$ gives $q_2 = 1$, and matching $x^3$ gives $q_3 = -\frac76$

Therefore
$$f(x) = \boxed{1 + x^2 - \frac{7x^3}{6} + \frac{47x^4}{24} - \cdots}$$
