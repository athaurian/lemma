---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q488"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 23
question_label: "9.7 Exercise 23"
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

$$f(x) = \int_0^x \frac{e^t}{1+t}\, dt$$

## Hint

Find the series of the integrand, then integrate term by term.

## Solution

First find the series of the integrand. With $e^t = 1 + t + \frac{t^2}{2} + \frac{t^3}{6} + \cdots$ and $\frac{1}{1+t} = 1 - t + t^2 - t^3 + \cdots$,
$$\frac{e^t}{1+t} = 1 + \frac{t^2}{2} - \frac{t^3}{3} + \frac{3t^4}{8} - \cdots$$
(the constant and linear terms cancel). Integrate term by term:
$$f(x) = \boxed{x + \frac{x^3}{6} - \frac{x^4}{12} + \frac{3x^5}{40} - \cdots}$$
As a check, differentiating gives back $1 + \frac{x^2}{2} - \frac{x^3}{3} + \cdots = \frac{e^x}{1+x}$ to the displayed order.
