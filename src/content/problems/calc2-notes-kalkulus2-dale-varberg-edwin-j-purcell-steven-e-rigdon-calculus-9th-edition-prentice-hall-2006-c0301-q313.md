---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q313"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-14, show that $f$ has an inverse by showing that it is strictly monotonic (see Example 1).

$f(x) = -x^5 - x^3$

## Hint

Differentiate and examine the sign, or compare values directly using the fact that $x \mapsto x^3$ and $x \mapsto x^5$ are strictly increasing.

## Solution

Differentiate:
$$f'(x) = -5x^4 - 3x^2 = -(5x^4 + 3x^2).$$
For $x \ne 0$ the expression $5x^4 + 3x^2$ is positive, so $f'(x) < 0$, while $f'(0) = 0$.

A derivative that is negative except at isolated points makes the function strictly decreasing. Directly, if $x_1 < x_2$, then $x_1^5 < x_2^5$ and $x_1^3 < x_2^3$, so
$$f(x_2) - f(x_1) = -(x_2^5 - x_1^5) - (x_2^3 - x_1^3) < 0.$$
Thus $f$ is strictly decreasing on $(-\infty, \infty)$, hence strictly monotonic, hence has an inverse.

$$\boxed{f \text{ is strictly decreasing, so } f \text{ is invertible.}}$$
