---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q323"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q323.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$f(x) = \sqrt{x + 1}$

## Hint

Solve $y = \sqrt{x+1}$ for $x$, and note that the domain $x \ge -1$ gives range $y \ge 0$.

## Solution

The domain of $f$ is $x \ge -1$ and its range is $y \ge 0$. Set $y = \sqrt{x + 1}$ and solve:
$$y^2 = x + 1, \qquad x = y^2 - 1.$$
Since $y \ge 0$, the inverse is
$$f^{-1}(x) = x^2 - 1, \qquad x \ge 0.$$

Verification, for $x \ge -1$ and for $x \ge 0$:
$$f^{-1}(f(x)) = \left(\sqrt{x+1}\right)^2 - 1 = (x + 1) - 1 = x, \qquad f(f^{-1}(x)) = \sqrt{(x^2 - 1) + 1} = \sqrt{x^2} = |x| = x.$$

$$\boxed{f^{-1}(x) = x^2 - 1, \quad x \ge 0}$$
