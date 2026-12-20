---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q275"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 23
question_label: "4.1 Exercise 23"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q275.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 231)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-24, use Special Sum Formulas 1-4 to find each sum.

$$\sum_{i=1}^{n}(2i^2 - 3i + 1)$$

## Hint

Apply Formulas 1 and 2 and simplify.

## Solution

$$\sum_{i=1}^{n}(2i^2 - 3i + 1) = 2\frac{n(n+1)(2n+1)}{6} - 3\frac{n(n+1)}{2} + n.$$
Putting everything over $6$:
$$= \frac{2n(n+1)(2n+1) - 9n(n+1) + 6n}{6} = \frac{n\left[2(2n^2+3n+1) - 9n - 3\right]}{6} = \boxed{\frac{n(n-1)(4n+1)}{6}}.$$
