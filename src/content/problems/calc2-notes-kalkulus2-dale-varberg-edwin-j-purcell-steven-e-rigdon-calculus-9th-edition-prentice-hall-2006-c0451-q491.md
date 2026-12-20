---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q491"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 26
question_label: "9.7 Exercise 26"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q491.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 497)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Follow the directions of Problem 25.

(a) $1 + x^2 + x^4 + x^6 + x^8 + \cdots$

(b) $\cos x + \cos^2 x + \cos^3 x + \cos^4 x + \cdots$

(c) $\frac{x^2}{2} + \frac{x^4}{4} + \frac{x^6}{6} + \frac{x^8}{8} + \cdots$

## Hint

Match each series to a geometric series or a standard series, then substitute.

## Solution

(a) Geometric series with ratio $x^2$:
$$1 + x^2 + x^4 + x^6 + \cdots = \frac{1}{1 - x^2}, \qquad |x| < 1.$$

(b) Geometric series with ratio $\cos x$:
$$\cos x + \cos^2 x + \cos^3 x + \cdots = \frac{\cos x}{1 - \cos x},$$
provided $|\cos x| < 1$.

(c) Since $-\ln(1 - u) = \sum_{n=1}^{\infty}\frac{u^n}{n}$, with $u = x^2$:
$$\frac{x^2}{2} + \frac{x^4}{4} + \frac{x^6}{6} + \cdots = -\frac12\ln(1 - x^2), \qquad |x| < 1.$$
