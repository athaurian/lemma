---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q481"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 16
question_label: "9.7 Exercise 16"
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

In Problems 13-16, use the result of Example 3 to find the power series in $x$ for the given functions.

$$f(x) = e^{2x} - 1 - 2x$$

## Hint

Substitute into the series for $e^u$.

## Solution

Substitute $u = 2x$ into $e^u = \sum_{n=0}^{\infty}\frac{u^n}{n!}$:
$$e^{2x} = 1 + 2x + \sum_{n=2}^{\infty}\frac{2^n x^n}{n!}.$$
Subtracting the first two terms,
$$f(x) = \boxed{\sum_{n=2}^{\infty}\frac{2^n x^n}{n!}} = 2x^2 + \frac{4x^3}{3} + \frac{2x^4}{3} + \cdots$$
The radius of convergence is $\boxed{R = \infty}$.
