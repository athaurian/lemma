---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q465"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 4
question_label: "9.7 Concepts Review 4"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 496)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The first five terms in the power series expansion for $\exp(x^2) - \ln(1-x)$ are _____.

## Hint

Combine the expansions from the previous two items.

## Solution

Using the previous items,
$$e^{x^2} = 1 + x^2 + \frac{x^4}{2} + \frac{x^6}{6} + \cdots, \qquad \ln(1-x) = -x - \frac{x^2}{2} - \frac{x^3}{3} - \frac{x^4}{4} - \cdots$$
Subtracting term by term,
$$e^{x^2} - \ln(1-x) = 1 + x + \frac{3}{2}x^2 + \frac{1}{3}x^3 + \frac{3}{4}x^4 + \cdots$$
The first five terms are $\boxed{1 + x + \frac{3}{2}x^2 + \frac{1}{3}x^3 + \frac{3}{4}x^4}$.
