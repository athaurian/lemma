---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q293"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 41
question_label: "4.1 Exercise 41"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q293.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Generalize the result of Problems 39 and 40 to the case of $m$ rows of $n$ oranges.

## Hint

Layer $j$ has $j$ rows of $j + (n-m)$ oranges; sum from $j = 1$ to $m$.

## Solution

With a bottom layer of $m$ rows of $n$ oranges ($n \ge m$), layer $j$ counted from the top has $j$ rows of $j + (n-m)$ oranges. Hence
$$\sum_{j=1}^{m} j\left(j + n - m\right) = \sum_{j=1}^m j^2 + (n-m)\sum_{j=1}^m j = \frac{m(m+1)(2m+1)}{6} + \frac{(n-m)m(m+1)}{2}.$$
Combining,
$$\boxed{\frac{m(m+1)(3n - m + 1)}{6}}.$$
Checks: $m=10$, $n=16$ gives $715$; $m=50$, $n=60$ gives $55675$.
