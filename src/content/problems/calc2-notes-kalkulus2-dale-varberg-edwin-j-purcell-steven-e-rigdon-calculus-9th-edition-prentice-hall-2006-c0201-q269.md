---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q269"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 17
question_label: "4.1 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q269.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 231)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-18, suppose that $\sum_{i=1}^{10} a_i = 40$ and $\sum_{i=1}^{10} b_i = 50$. Calculate each of the following (see Example 1).

$$\sum_{p=0}^{9}(a_{p+1} - b_{p+1})$$

## Hint

Reindex: $p+1$ runs from 1 to 10.

## Solution

Reindexing with $i = p+1$, the sum runs over $i = 1, \ldots, 10$:
$$\sum_{p=0}^{9}(a_{p+1} - b_{p+1}) = \sum_{i=1}^{10}(a_i - b_i) = 40 - 50 = \boxed{-10}.$$
