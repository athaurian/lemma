---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q328"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q328.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$f(x) = (x - 3)^2$, $x \ge 3$

## Hint

Solve $y = (x-3)^2$ for $x$, and use $x \ge 3$ to choose the positive square root.

## Solution

The domain of $f$ is $x \ge 3$ and its range is $y \ge 0$. Set $y = (x - 3)^2$, so $x - 3 = \pm\sqrt{y}$. Because $x \ge 3$, we take the positive sign:
$$f^{-1}(x) = 3 + \sqrt{x}, \qquad x \ge 0.$$

Verification, for $x \ge 3$ and for $x \ge 0$:
$$f^{-1}(f(x)) = 3 + \sqrt{(x-3)^2} = 3 + |x - 3| = 3 + (x - 3) = x, \qquad f(f^{-1}(x)) = \left(3 + \sqrt{x} - 3\right)^2 = x.$$

$$\boxed{f^{-1}(x) = 3 + \sqrt{x}, \quad x \ge 0}$$
