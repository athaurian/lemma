---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q518
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q518.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 1-20, find $D_x y$.

$$y = (2 - 3x^{2})^{4}(x^{7} + 3)^{3}$$

## Hint

Use the product rule, then the Chain Rule on each power factor.

## Solution

By the product rule,

$$D_x y = 4(2 - 3x^{2})^{3}(-6x)(x^{7} + 3)^{3} + (2 - 3x^{2})^{4}\cdot 3(x^{7} + 3)^{2}(7x^{6}).$$

That is,

$$D_x y = -24x(2 - 3x^{2})^{3}(x^{7} + 3)^{3} + 21x^{6}(2 - 3x^{2})^{4}(x^{7} + 3)^{2}.$$

Factor out $3x(2 - 3x^{2})^{3}(x^{7} + 3)^{2}$:

$$D_x y = 3x(2 - 3x^{2})^{3}(x^{7} + 3)^{2}\left[-8(x^{7} + 3) + 7x^{5}(2 - 3x^{2})\right].$$

The bracket equals $-8x^{7} - 24 + 14x^{5} - 21x^{7} = 14x^{5} - 29x^{7} - 24$, so

$$D_x y = 3x(2 - 3x^{2})^{3}(x^{7} + 3)^{2}(14x^{5} - 29x^{7} - 24).$$
