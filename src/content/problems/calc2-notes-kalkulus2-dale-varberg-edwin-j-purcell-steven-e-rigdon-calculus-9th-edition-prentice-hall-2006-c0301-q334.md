---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q334"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q334.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$$f(x) = \left(\frac{x^3 + 2}{x^3 + 1}\right)^5$$

## Hint

Take the fifth root of both sides, solve for $x^3$ as in Problem 27, then take the cube root.

## Solution

Set $y = \left(\frac{x^3 + 2}{x^3 + 1}\right)^5$ with $x \ne -1$, so $y \ne 1$. Take the real fifth root, $u = \sqrt[5]{y}$, so that $u = \frac{x^3+2}{x^3+1}$. As in Problem 27,
$$x^3 = \frac{2 - u}{u - 1}, \qquad x = \sqrt[3]{\frac{2 - u}{u - 1}}.$$
Hence
$$f^{-1}(x) = \sqrt[3]{\frac{2 - \sqrt[5]{x}}{\sqrt[5]{x} - 1}}, \quad x \ne 1.$$

Verification: the inner map $\frac{z^3+2}{z^3+1}$ has inverse $\sqrt[3]{\frac{2-z}{z-1}}$ by Problem 27, and the fifth power has inverse the fifth root, so composing them in either order returns the original argument.

$$\boxed{f^{-1}(x) = \sqrt[3]{\frac{2 - \sqrt[5]{x}}{\sqrt[5]{x} - 1}}, \quad x \ne 1}$$
