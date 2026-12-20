---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q361"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x) = \dfrac{x - 3}{x + 1}$. Show that $f(f(f(x))) = x$, provided $x \ne \pm 1$.

## Hint

First simplify $f(f(x))$, then apply $f$ once more.

## Solution

$$f(f(x)) = \frac{\dfrac{x - 3}{x + 1} - 3}{\dfrac{x - 3}{x + 1} + 1} = \frac{x - 3 - 3(x + 1)}{x - 3 + x + 1} = \frac{-2x - 6}{2x - 2} = \frac{x + 3}{1 - x}.$$

Then
$$f(f(f(x))) = f\left(\frac{x + 3}{1 - x}\right) = \frac{\dfrac{x + 3}{1 - x} - 3}{\dfrac{x + 3}{1 - x} + 1} = \frac{x + 3 - 3 + 3x}{x + 3 + 1 - x} = \frac{4x}{4} = x.$$

The restriction $x \ne \pm 1$ keeps every denominator nonzero: $x + 1 \ne 0$, $1 - x \ne 0$, and $f(x) \ne -1$ (which would fail only at $x = 1$).
