---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q317"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 11
question_label: "11"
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

$f(z) = (z - 1)^2$, $z \ge 1$

## Hint

Differentiate and check the sign of $f'$ on $[1, \infty)$.

## Solution

Differentiate:
$$f'(z) = 2(z - 1).$$
For $z \ge 1$ we have $z - 1 \ge 0$, so $f'(z) \ge 0$, and $f'(z) > 0$ for $z > 1$.

Hence $f$ is strictly increasing on $[1, \infty)$, where $(z-1)^2$ grows from $0$ without bound. A strictly monotonic function is one-to-one, so $f$ has an inverse.

$$\boxed{f(z) = (z-1)^2 \text{ is strictly increasing on } [1,\infty), \text{ so it is invertible.}}$$
