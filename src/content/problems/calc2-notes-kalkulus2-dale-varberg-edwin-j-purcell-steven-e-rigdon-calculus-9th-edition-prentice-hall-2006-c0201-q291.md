---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q291"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 39
question_label: "4.1 Exercise 39"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q291.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A grocer stacks oranges in a pyramidlike pile. If the bottom layer is rectangular with 10 rows of 16 oranges and the top layer has a single row of oranges, how many oranges are in the stack?

## Hint

Layer $j$ (from the top) has $j$ rows of $j+6$ oranges.

## Solution

Each layer above the bottom loses one row and one orange per row, so the layers are
$$10\times16,\ 9\times15,\ \ldots,\ 1\times7,$$
the top layer being a single row of 7. The total is
$$\sum_{j=1}^{10} j(j+6) = \sum_{j=1}^{10}j^2 + 6\sum_{j=1}^{10}j = 385 + 6(55) = \boxed{715}.$$
