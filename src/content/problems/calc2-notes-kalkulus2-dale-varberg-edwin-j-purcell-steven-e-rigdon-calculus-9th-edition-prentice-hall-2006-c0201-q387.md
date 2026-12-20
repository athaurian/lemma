---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q387"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 30
question_label: "4.3 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q387.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-32, find the interval(s) on which the graph of $y = f(x)$, $x \ge 0$, is (a) increasing and (b) concave up.

$f(x) = \int_0^x (t + \sin t)\,dt$

## Hint

Compute $f'$ (and $f''$) with the FTC.

## Solution

$$f'(x) = x + \sin x \ge 0 \text{ for } x \ge 0$$
(with equality only at $x = 0$), so $f$ is increasing on $(0,\infty)$. Next,
$$f''(x) = 1 + \cos x \ge 0,$$
with equality only at $x = \pi, 3\pi, 5\pi, \ldots$ Hence $f$ is concave up on $(0,\pi)$, $(\pi, 3\pi)$, $(3\pi,5\pi)$, $\ldots$
