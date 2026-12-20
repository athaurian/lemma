---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q333"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q333.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$f(x) = \frac{x^3 + 2}{x^3 + 1}$

## Hint

Clear the denominator in $y = \frac{x^3+2}{x^3+1}$ and solve for $x^3$, then take the cube root.

## Solution

Set $y = \frac{x^3 + 2}{x^3 + 1}$ with $x \ne -1$, so $y \ne 1$. Clearing the denominator:
$$y(x^3 + 1) = x^3 + 2, \qquad x^3(y - 1) = 2 - y, \qquad x^3 = \frac{2 - y}{y - 1}.$$
Taking the real cube root,
$$f^{-1}(x) = \sqrt[3]{\frac{2 - x}{x - 1}}, \quad x \ne 1.$$

Verification, for $x \ne -1$ and for $x \ne 1$:
$$f^{-1}(f(x)) = \sqrt[3]{\frac{2 - \frac{x^3+2}{x^3+1}}{\frac{x^3+2}{x^3+1} - 1}} = \sqrt[3]{\frac{x^3}{1}} = x, \qquad f(f^{-1}(x)) = \frac{\frac{2-x}{x-1} + 2}{\frac{2-x}{x-1} + 1} = \frac{(2-x) + 2(x-1)}{(2-x) + (x-1)} = \frac{x}{1} = x.$$

$$\boxed{f^{-1}(x) = \sqrt[3]{\frac{2 - x}{x - 1}}, \quad x \ne 1}$$
