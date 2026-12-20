---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q494"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 29
question_label: "9.7 Exercise 29"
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

Use the method of substitution (Example 6) to find power series through terms of degree 3.

(a) $\tan^{-1}(e^x - 1)$

(b) $e^{e^x - 1}$

## Hint

Substitute $u = e^x - 1$ and keep only terms through degree 3.

## Solution

(a) Let $u = e^x - 1 = x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots$. Using $\tan^{-1}u = u - \frac{u^3}{3} + \cdots$ and keeping terms through degree 3 (where $u^3 = x^3 + \cdots$):
$$\tan^{-1}(e^x - 1) = \left(x + \frac{x^2}{2} + \frac{x^3}{6}\right) - \frac{x^3}{3} + \cdots = \boxed{x + \frac{x^2}{2} - \frac{x^3}{6} + \cdots}$$

(b) With the same $u$ and $e^u = 1 + u + \frac{u^2}{2} + \frac{u^3}{6} + \cdots$, keeping terms through degree 3 (where $u^2 = x^2 + x^3 + \cdots$ and $u^3 = x^3 + \cdots$):
$$e^{e^x-1} = 1 + \left(x + \frac{x^2}{2} + \frac{x^3}{6}\right) + \frac{x^2 + x^3}{2} + \frac{x^3}{6} + \cdots = \boxed{1 + x + x^2 + \frac{5x^3}{6} + \cdots}$$
