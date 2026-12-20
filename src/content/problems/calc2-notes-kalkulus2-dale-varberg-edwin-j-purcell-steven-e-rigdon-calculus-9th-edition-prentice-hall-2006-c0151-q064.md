---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q064
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Concepts Test'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-concepts
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: true-false
choices:
- key: 'True'
  text: 'True'
- key: 'False'
  text: 'False'
correct_choice: 'True'
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

If $x^3$ is a factor of the differentiable function $f(x)$, then $x^2$ is a factor of its derivative.

## Hint

Write $f(x) = x^3 g(x)$ and differentiate.

## Solution

Since $x^3$ is a factor of $f$, $f(x) = x^3 g(x)$ for some differentiable $g$. The product rule gives
$$f'(x) = 3x^2 g(x) + x^3 g'(x) = x^2\big(3g(x) + x g'(x)\big).$$
Thus $x^2$ is a factor of $f'$. The assertion is true. In general, if $x^n$ divides $f$, then $x^{n-1}$ divides $f'$.

$$\boxed{\text{True}}$$
