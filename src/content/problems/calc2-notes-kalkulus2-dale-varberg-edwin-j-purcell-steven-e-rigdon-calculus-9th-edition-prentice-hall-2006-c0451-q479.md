---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q479"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 14
question_label: "9.7 Exercise 14"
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

$$f(x) = xe^{x^2}$$

## Hint

Substitute into the series for $e^u$.

## Solution

Substitute $u = x^2$ into $e^u = \sum_{n=0}^{\infty}\frac{u^n}{n!}$ and multiply by $x$:
$$f(x) = x\sum_{n=0}^{\infty}\frac{x^{2n}}{n!} = \boxed{\sum_{n=0}^{\infty} \frac{x^{2n+1}}{n!}} = x + x^3 + \frac{x^5}{2} + \cdots$$
The radius of convergence is $\boxed{R = \infty}$.
