---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q530
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 30
question_label: '30'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q530.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 29-32, evaluate the indicated derivative.

$$G'(1) \text{ if } G(t) = (t^{2} + 9)^{3}(t^{2} - 2)^{4}$$

## Hint

Differentiate with the product rule and the Chain Rule, then substitute $t = 1$.

## Solution

By the product rule and the Chain Rule,

$$G'(t) = 3(t^{2} + 9)^{2}(2t)(t^{2} - 2)^{4} + (t^{2} + 9)^{3}\cdot 4(t^{2} - 2)^{3}(2t).$$

At $t = 1$, $t^{2} + 9 = 10$ and $t^{2} - 2 = -1$, so

$$G'(1) = 3\cdot 100\cdot 2\cdot 1 + 1000\cdot 4\cdot (-1)\cdot 2 = 600 - 8000 = -7400.$$
