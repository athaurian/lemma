---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q489"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 24
question_label: "9.7 Exercise 24"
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

$$f(x) = \int_0^x \frac{\tan^{-1} t}{t}\, dt$$

## Hint

Find the series of the integrand, then integrate term by term.

## Solution

Since $\tan^{-1}t = t - \frac{t^3}{3} + \frac{t^5}{5} - \cdots$,
$$\frac{\tan^{-1}t}{t} = 1 - \frac{t^2}{3} + \frac{t^4}{5} - \frac{t^6}{7} + \cdots = \sum_{n=0}^{\infty}(-1)^n\frac{t^{2n}}{2n+1}.$$
Integrating term by term,
$$f(x) = \boxed{\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{(2n+1)^2}} = x - \frac{x^3}{9} + \frac{x^5}{25} - \frac{x^7}{49} + \cdots$$
The radius of convergence is $1$.
