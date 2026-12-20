---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q325"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q325.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$$f(x) = -\frac{1}{x - 3}$$

## Hint

Solve $y = -\frac{1}{x-3}$ for $x$.

## Solution

Set $y = -\frac{1}{x - 3}$, with $x \ne 3$ and $y \ne 0$, and solve:
$$x - 3 = -\frac{1}{y}, \qquad x = 3 - \frac{1}{y}.$$
So
$$f^{-1}(x) = 3 - \frac{1}{x}, \qquad x \ne 0.$$

Verification, for $x \ne 3$ and for $x \ne 0$:
$$f^{-1}(f(x)) = 3 - \frac{1}{-\frac{1}{x-3}} = 3 + (x - 3) = x, \qquad f(f^{-1}(x)) = -\frac{1}{\left(3 - \frac{1}{x}\right) - 3} = -\frac{1}{-\frac{1}{x}} = x.$$

$$\boxed{f^{-1}(x) = 3 - \frac{1}{x}, \quad x \ne 0}$$
