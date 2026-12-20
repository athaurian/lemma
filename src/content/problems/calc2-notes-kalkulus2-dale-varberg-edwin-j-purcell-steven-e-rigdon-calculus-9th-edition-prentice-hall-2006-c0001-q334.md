---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q334"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q334.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

If $f(s) = \sqrt{s^2 - 4}$ and $g(w) = |1 + w|$, find formulas for $(f \circ g)(x)$ and $(g \circ f)(x)$.

## Hint

Substitute the inner function into the outer one, and use $|u|^2 = u^2$ for the first composition.

## Solution

$(f \circ g)(x) = f(g(x)) = f(|1 + x|) = \sqrt{|1 + x|^2 - 4} = \sqrt{(1 + x)^2 - 4} = \sqrt{x^2 + 2x - 3}$.
The domain is where $(1 + x)^2 \ge 4$, that is $x \ge 1$ or $x \le -3$.

$(g \circ f)(x) = g(f(x)) = \left|1 + \sqrt{x^2 - 4}\right| = 1 + \sqrt{x^2 - 4}$,
because $\sqrt{x^2 - 4} \ge 0$. The domain is $|x| \ge 2$.
