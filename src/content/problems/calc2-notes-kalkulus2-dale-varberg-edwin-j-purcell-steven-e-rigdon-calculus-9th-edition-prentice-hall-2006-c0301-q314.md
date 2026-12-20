---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q314"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 8
question_label: "8"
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

$f(x) = x^7 + x^5$

## Hint

Differentiate and examine the sign, or compare values directly using the fact that $x \mapsto x^5$ and $x \mapsto x^7$ are strictly increasing.

## Solution

Differentiate:
$$f'(x) = 7x^6 + 5x^4 = x^4(7x^2 + 5).$$
Since $x^4 \ge 0$ and $7x^2 + 5 > 0$, we have $f'(x) \ge 0$, with equality only at $x = 0$.

Directly, if $x_1 < x_2$, then $x_1^5 < x_2^5$ and $x_1^7 < x_2^7$, so
$$f(x_2) - f(x_1) = (x_2^7 - x_1^7) + (x_2^5 - x_1^5) > 0.$$
Thus $f$ is strictly increasing on $(-\infty, \infty)$, hence strictly monotonic, hence has an inverse.

$$\boxed{f \text{ is strictly increasing, so } f \text{ is invertible.}}$$
