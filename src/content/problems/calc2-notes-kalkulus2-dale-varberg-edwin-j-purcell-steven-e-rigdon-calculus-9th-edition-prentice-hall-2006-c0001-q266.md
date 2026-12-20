---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q266"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.4"
paper_slug: "varberg-calculus-9e-ps04"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-30, plot the graph of each equation. Begin by checking for symmetries and be sure to find all $x$- and $y$-intercepts.

$$y = x^4(x - 1)^4(x + 1)^4$$

## Hint

Rewrite as a fourth power and test the $y$-axis symmetry.

## Solution

Write $y = [x(x - 1)(x + 1)]^4 = (x^3 - x)^4$. Replacing $x$ by $-x$ leaves the equation unchanged, so the graph is symmetric about the $y$-axis. It is not symmetric about the $x$-axis, since $y \ge 0$.

The $x$-intercepts are $(-1, 0)$, $(0, 0)$ and $(1, 0)$, each of multiplicity $4$, so the graph touches the axis at all three and lies above it. The $y$-intercept is $(0, 0)$.

Since $y \ge 0$ and grows like $x^{12}$ for large $|x|$, the graph rises steeply outside $[-1, 1]$. Between consecutive zeros the inner function $x^3 - x$ has local extrema at $x = \pm\tfrac{1}{\sqrt{3}}$ with $|x^3 - x| = \tfrac{2}{3\sqrt{3}}$, so the two humps reach height $\left(\tfrac{2}{3\sqrt{3}}\right)^4 = \tfrac{16}{729} \approx 0.022$.
