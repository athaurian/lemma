---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q558
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 58
question_label: '58'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q558.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

In Problems 47-58, express the indicated derivative in terms of the function $F(x)$. Assume that $F$ is differentiable.

$$D_x \sec^2 F(x)$$

## Hint

Write $\sec^2 F(x) = (\sec F(x))^2$ and apply the Chain Rule.

## Solution

With $u = \sec F(x)$, $D_x(u^2) = 2u \cdot u'$. Since $u' = \sec F(x)\tan F(x) \cdot F'(x)$,

$$D_x \sec^2 F(x) = 2\sec F(x) \cdot \sec F(x)\tan F(x) \cdot F'(x).$$

Therefore

$$D_x \sec^2 F(x) = 2\sec^2 F(x)\tan F(x) \, F'(x).$$
