---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q385"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 28
question_label: "4.3 Exercise 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q385.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-32, find the interval(s) on which the graph of $y = f(x)$, $x \ge 0$, is (a) increasing and (b) concave up.

$f(x) = \int_0^x \frac{1+t}{1+t^2}\,dt$

## Hint

Compute $f'$ (and $f''$) with the FTC.

## Solution

$$f'(x) = \frac{1+x}{1+x^2} > 0 \text{ for } x \ge 0,$$
so $f$ is increasing on $(0,\infty)$. Next,
$$f''(x) = \frac{(1+x^2) - (1+x)(2x)}{(1+x^2)^2} = \frac{1 - 2x - x^2}{(1+x^2)^2}.$$
The numerator vanishes at $x = -1 \pm \sqrt2$, so for $x \ge 0$, $f'' > 0$ exactly on $(0, \sqrt2 - 1)$: $f$ is concave up on $(0, \sqrt2-1)$ and concave down on $(\sqrt2-1, \infty)$.
