---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q331"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q331.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$f(x) = \frac{x - 1}{x + 1}$

## Hint

Clear the denominator in $y = \frac{x-1}{x+1}$ and collect the terms containing $x$.

## Solution

Set $y = \frac{x - 1}{x + 1}$ with $x \ne -1$, so $y \ne 1$. Clearing the denominator:
$$y(x + 1) = x - 1, \qquad yx + y = x - 1, \qquad x(y - 1) = -1 - y.$$
So
$$x = \frac{1 + y}{1 - y}, \qquad f^{-1}(x) = \frac{1 + x}{1 - x}, \quad x \ne 1.$$

Verification, for $x \ne -1$ and for $x \ne 1$:
$$f^{-1}(f(x)) = \frac{1 + \frac{x-1}{x+1}}{1 - \frac{x-1}{x+1}} = \frac{(x+1) + (x-1)}{(x+1) - (x-1)} = \frac{2x}{2} = x, \qquad f(f^{-1}(x)) = \frac{\frac{1+x}{1-x} - 1}{\frac{1+x}{1-x} + 1} = \frac{(1+x)-(1-x)}{(1+x)+(1-x)} = \frac{2x}{2} = x.$$

$$\boxed{f^{-1}(x) = \frac{1 + x}{1 - x}, \quad x \ne 1}$$
