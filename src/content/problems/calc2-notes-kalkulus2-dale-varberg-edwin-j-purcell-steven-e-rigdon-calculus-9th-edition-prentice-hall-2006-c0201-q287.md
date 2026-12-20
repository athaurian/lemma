---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q287"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 35
question_label: "4.1 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 231)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the definitions in Problem 33 to show that each is true.

(a) $$\sum_{i=1}^n (x_i - \bar{x}) = 0$$

(b) $$s^2 = \left(\frac1n\sum_{i=1}^n x_i^2\right) - \bar{x}^2$$

## Hint

For (a) distribute; for (b) expand the square and use (a).

## Solution

**(a)**
$$\sum_{i=1}^n (x_i - \bar{x}) = \sum_{i=1}^n x_i - n\bar{x} = n\bar{x} - n\bar{x} = 0.$$

**(b)** Expanding the square,
$$s^2 = \frac1n\sum_{i=1}^n (x_i^2 - 2x_i\bar{x} + \bar{x}^2) = \frac1n\sum_{i=1}^n x_i^2 - 2\bar{x}\cdot\frac1n\sum_{i=1}^n x_i + \bar{x}^2.$$
Since $\frac1n\sum x_i = \bar{x}$,
$$s^2 = \frac1n\sum_{i=1}^n x_i^2 - 2\bar{x}^2 + \bar{x}^2 = \frac1n\sum_{i=1}^n x_i^2 - \bar{x}^2.$$
