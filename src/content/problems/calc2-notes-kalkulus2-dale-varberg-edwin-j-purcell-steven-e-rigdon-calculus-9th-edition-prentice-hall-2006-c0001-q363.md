---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q363"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q363.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x) = \dfrac{x}{\sqrt{x - 1}}$. Find and simplify.

(a) $f\left(\dfrac{1}{x}\right)$
(b) $f(f(x))$

## Hint

For (a) combine the terms under the square root over a common denominator. For (b) set $y = f(x)$ and simplify $y - 1$ before forming $y/\sqrt{y - 1}$.

## Solution

The domain of $f$ is $x > 1$.

(a)
$$f(1/x) = \frac{1/x}{\sqrt{1/x - 1}} = \frac{1/x}{\sqrt{\dfrac{1 - x}{x}}} = \frac{1}{x} \cdot \frac{\sqrt{x}}{\sqrt{1 - x}} = \frac{1}{\sqrt{x(1 - x)}},$$
which requires $0 < x < 1$ so that $1/x > 1$.

(b) Let $y = f(x) = \dfrac{x}{\sqrt{x - 1}}$. Then $y - 1 = \dfrac{x - \sqrt{x - 1}}{\sqrt{x - 1}}$ and
$$f(f(x)) = \frac{y}{\sqrt{y - 1}} = \frac{x/\sqrt{x - 1}}{\sqrt{\dfrac{x - \sqrt{x - 1}}{\sqrt{x - 1}}}} = \frac{x}{(x - 1)^{1/4}\sqrt{x - \sqrt{x - 1}}},$$
valid for $x > 1$.
