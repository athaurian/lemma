---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q529
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q529.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 29-32, evaluate the indicated derivative.

$$f'(3) \text{ if } f(x) = \left(\dfrac{x^{2} + 1}{x + 2}\right)^{3}$$

## Hint

Differentiate first with the Chain Rule and the quotient rule, then substitute $x = 3$.

## Solution

Write $f(x) = u^{3}$ with $u = \dfrac{x^{2} + 1}{x + 2}$. Then

$$f'(x) = 3u^{2}\cdot u' = 3\left(\dfrac{x^{2} + 1}{x + 2}\right)^{2}\cdot \dfrac{2x(x + 2) - (x^{2} + 1)}{(x + 2)^{2}}.$$

At $x = 3$, $u = \dfrac{10}{5} = 2$ and $u' = \dfrac{6\cdot 5 - 10}{25} = \dfrac{20}{25} = \dfrac{4}{5}$. Therefore

$$f'(3) = 3\cdot 2^{2}\cdot \dfrac{4}{5} = \dfrac{48}{5}.$$
