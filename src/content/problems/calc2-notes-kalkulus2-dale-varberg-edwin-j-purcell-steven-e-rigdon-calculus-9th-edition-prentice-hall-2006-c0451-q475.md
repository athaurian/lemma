---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q475"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 10
question_label: "9.7 Exercise 10"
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

In Problems 1-10, find the power series representation for $f(x)$ and specify the radius of convergence. Each is somehow related to a geometric series (see Examples 1 and 2).

$$f(x) = \int_0^x \tan^{-1} t\, dt$$

## Hint

Integrate the known series for the integrand term by term.

## Solution

For $|t| < 1$,
$$\tan^{-1} t = \sum_{n=0}^{\infty} (-1)^n \frac{t^{2n+1}}{2n+1}.$$
Integrating term by term,
$$f(x) = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+2}}{(2n+1)(2n+2)} = \boxed{\frac{x^2}{2} - \frac{x^4}{12} + \frac{x^6}{30} - \cdots}$$
Integration preserves the radius, so $\boxed{R = 1}$.

As a check, differentiating the result gives $\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{2n+1} = \tan^{-1} x$.
