---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q004
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Review and Preview Problems"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-review
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q004.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 101 / book p. 92)"
references:
- kind: problem
  label: "Problem 1"
  id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q001
has_diagram: false
---

## Problem

Repeat (a) through (h) of Problem 1 for the function $f(x) = x^3 + 1$.

## Hint

Expand $(a + h)^3 = a^3 + 3a^2h + 3ah^2 + h^3$ and cancel before dividing by $h$.

## Solution

With $f(x) = x^3 + 1$:

(a) $f(2) = 8 + 1 = 9$.

(b) $f(2.1) = (2.1)^3 + 1 = 9.261 + 1 = 10.261$.

(c) $f(2.1) - f(2) = 10.261 - 9 = 1.261$.

(d) $\dfrac{f(2.1) - f(2)}{2.1 - 2} = \dfrac{1.261}{0.1} = 12.61$.

(e) $f(a + h) = (a + h)^3 + 1 = a^3 + 3a^2h + 3ah^2 + h^3 + 1$.

(f) $f(a + h) - f(a) = 3a^2h + 3ah^2 + h^3$.

(g) $\dfrac{f(a + h) - f(a)}{(a + h) - a} = \dfrac{h(3a^2 + 3ah + h^2)}{h} = 3a^2 + 3ah + h^2$ for $h \neq 0$.

(h) $\lim_{h \to 0}(3a^2 + 3ah + h^2) = 3a^2$.
