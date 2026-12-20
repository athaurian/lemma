---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q327"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q327.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$f(x) = 4x^2$, $x \le 0$

## Hint

Solve $y = 4x^2$ for $x$, and use $x \le 0$ to choose the negative square root.

## Solution

The domain of $f$ is $x \le 0$ and its range is $y \ge 0$. Set $y = 4x^2$, so $x^2 = y/4$ and $x = \pm\sqrt{y}/2$. Because $x \le 0$, we take the negative sign:
$$f^{-1}(x) = -\frac{\sqrt{x}}{2}, \qquad x \ge 0.$$

Verification, for $x \le 0$ and for $x \ge 0$:
$$f^{-1}(f(x)) = -\frac{\sqrt{4x^2}}{2} = -\frac{2|x|}{2} = -|x| = x, \qquad f(f^{-1}(x)) = 4\left(-\frac{\sqrt{x}}{2}\right)^2 = 4 \cdot \frac{x}{4} = x.$$

$$\boxed{f^{-1}(x) = -\frac{\sqrt{x}}{2}, \quad x \ge 0}$$
