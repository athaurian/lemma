---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q289"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 37
question_label: "4.1 Exercise 37"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $x_1, x_2, \ldots, x_n$ be any real numbers. Find the value of $c$ that minimizes
$$\sum_{i=1}^{n}(x_i - c)^2.$$

## Hint

Differentiate with respect to $c$.

## Solution

Expand:
$$\sum_{i=1}^n (x_i - c)^2 = \sum x_i^2 - 2c\sum x_i + nc^2.$$
As a function of $c$ this is a quadratic; its derivative is $-2\sum x_i + 2nc$, which vanishes when
$$c = \frac1n\sum_{i=1}^n x_i = \bar x.$$
The second derivative is $2n > 0$, so $c = \bar{x}$ gives the minimum.
