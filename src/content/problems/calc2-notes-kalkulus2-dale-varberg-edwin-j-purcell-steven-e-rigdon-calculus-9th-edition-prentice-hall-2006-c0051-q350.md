---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q350"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Review and Preview Problems (Ch. 0 to Ch. 1)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-preview"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q350.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 63 / book p. 54)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the functions $f(x)$ and $g(x)$ from Problem 9 at the following values of $x$: $0$, $0.9$, $0.99$, $0.999$, $1.001$, $1.01$, $1.1$, $2$.

## Hint

Simplify first: $f(x) = x + 1$ for $x \ne 1$, and $g(x) = \dfrac{x - 1}{2x + 1}$ for $x \ne 1, -\frac{1}{2}$.

## Solution

Using $f(x) = x + 1$ and $g(x) = \dfrac{x - 1}{2x + 1}$:

| $x$ | 0 | 0.9 | 0.99 | 0.999 | 1.001 | 1.01 | 1.1 | 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $f(x)$ | 1 | 1.9 | 1.99 | 1.999 | 2.001 | 2.01 | 2.1 | 3 |
| $g(x)$ | -1 | -0.03571 | -0.003356 | -0.0003336 | 0.0003331 | 0.003311 | 0.03125 | 0.2 |

The tables show $f(x) \to 2$ and $g(x) \to 0$ as $x \to 1$, even though neither function is defined at $x = 1$.
