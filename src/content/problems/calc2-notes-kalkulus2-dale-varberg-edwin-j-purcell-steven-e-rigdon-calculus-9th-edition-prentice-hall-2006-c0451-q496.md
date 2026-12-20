---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q496"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 31
question_label: "9.7 Exercise 31"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 497)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the power series representation of $x/(x^2 - 3x + 2)$. Hint: Use partial fractions.

## Hint

Split into partial fractions and expand each piece geometrically.

## Solution

Factor the denominator: $x^2 - 3x + 2 = (x-1)(x-2)$. Partial fractions:
$$\frac{x}{(x-1)(x-2)} = \frac{A}{x-1} + \frac{B}{x-2}.$$
Covering up: at $x = 1$, $A = \frac{1}{1-2} = -1$. At $x = 2$, $B = \frac{2}{2-1} = 2$. Hence
$$\frac{x}{x^2-3x+2} = \frac{-1}{x-1} + \frac{2}{x-2} = \frac{1}{1-x} - \frac{1}{1-\frac{x}{2}}.$$
Expanding both as geometric series,
$$f(x) = \sum_{n=0}^{\infty} x^n - \sum_{n=0}^{\infty}\frac{x^n}{2^n} = \boxed{\sum_{n=0}^{\infty}\left(1 - \frac{1}{2^n}\right)x^n},$$
valid for $|x| < 1$ (the smaller of the two radii $1$ and $2$).
