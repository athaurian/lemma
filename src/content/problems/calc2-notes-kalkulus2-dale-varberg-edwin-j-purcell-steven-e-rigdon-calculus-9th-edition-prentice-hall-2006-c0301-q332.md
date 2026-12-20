---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q332"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q332.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$$f(x) = \left(\frac{x - 1}{x + 1}\right)^3$$

## Hint

Take the cube root of both sides first, then solve the resulting fractional linear equation as in Problem 25.

## Solution

Set $y = \left(\frac{x - 1}{x + 1}\right)^3$ with $x \ne -1$, so $y \ne 1$. Take the real cube root:
$$\sqrt[3]{y} = \frac{x - 1}{x + 1}.$$
Solving this for $x$ as in Problem 25, with $u = \sqrt[3]{y}$:
$$u(x + 1) = x - 1, \qquad x(u - 1) = -1 - u, \qquad x = \frac{1 + u}{1 - u}.$$
Hence
$$f^{-1}(x) = \frac{1 + \sqrt[3]{x}}{1 - \sqrt[3]{x}}, \quad x \ne 1.$$

Verification, with $u = \sqrt[3]{x}$: since $\frac{1+u}{1-u}$ is the inverse of $\frac{x-1}{x+1}$ by Problem 25, applying $\frac{z-1}{z+1}$ to it returns $u$, and cubing gives back $x$. In the other order, $f^{-1}(f(x))$ takes the cube root of a cube, giving $\frac{x-1}{x+1}$, and then the inverse of the fractional linear map, giving $x$.

$$\boxed{f^{-1}(x) = \frac{1 + \sqrt[3]{x}}{1 - \sqrt[3]{x}}, \quad x \ne 1}$$
