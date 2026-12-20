---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q388"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 31
question_label: "4.3 Exercise 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q388.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-32, find the interval(s) on which the graph of $y = f(x)$, $x \ge 0$, is (a) increasing and (b) concave up.

$f(x) = \int_1^x \frac{1}{\theta}\,d\theta$

## Hint

$f(x) = \ln x$ for $x > 0$.

## Solution

For $x > 0$, $f(x) = \ln x$, so
$$f'(x) = \frac1x > 0 \quad (f \text{ is increasing on } (0,\infty)), \qquad f''(x) = -\frac{1}{x^2} < 0.$$
Since $f'' < 0$ everywhere, the graph is never concave up (there is no interval for part (b)).
