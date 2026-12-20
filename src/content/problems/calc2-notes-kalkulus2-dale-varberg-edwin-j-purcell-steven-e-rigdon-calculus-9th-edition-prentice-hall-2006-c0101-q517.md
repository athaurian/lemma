---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q517
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q517.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 1-20, find $D_x y$.

$$y = (3x - 2)^{2}(3 - x^{2})^{2}$$

## Hint

This is a product of two powers, so apply the product rule and then the Chain Rule to each factor.

## Solution

By the product rule,

$$D_x y = 2(3x - 2)\cdot 3\cdot (3 - x^{2})^{2} + (3x - 2)^{2}\cdot 2(3 - x^{2})\cdot (-2x).$$

That is,

$$D_x y = 6(3x - 2)(3 - x^{2})^{2} - 4x(3x - 2)^{2}(3 - x^{2}).$$

Factor out $2(3x - 2)(3 - x^{2})$:

$$D_x y = 2(3x - 2)(3 - x^{2})\left[3(3 - x^{2}) - 2x(3x - 2)\right].$$

The bracket simplifies to $9 - 3x^{2} - 6x^{2} + 4x = 9 + 4x - 9x^{2}$, so

$$D_x y = 2(3x - 2)(3 - x^{2})(9 + 4x - 9x^{2}).$$
