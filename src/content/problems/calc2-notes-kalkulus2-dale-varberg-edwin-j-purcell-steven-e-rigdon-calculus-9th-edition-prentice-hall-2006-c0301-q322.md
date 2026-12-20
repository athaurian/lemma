---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q322"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q322.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$$f(x) = -\frac{x}{3} + 1$$

## Hint

Solve $y = -\frac{x}{3} + 1$ for $x$.

## Solution

Set $y = -\frac{x}{3} + 1$ and solve for $x$:
$$y - 1 = -\frac{x}{3}, \qquad x = -3(y - 1) = 3 - 3y.$$
So $f^{-1}(x) = 3 - 3x$.

Verification:
$$f^{-1}(f(x)) = 3 - 3\left(-\frac{x}{3} + 1\right) = 3 + x - 3 = x, \qquad f(f^{-1}(x)) = -\frac{3 - 3x}{3} + 1 = -(1 - x) + 1 = x.$$

$$\boxed{f^{-1}(x) = 3 - 3x}$$
