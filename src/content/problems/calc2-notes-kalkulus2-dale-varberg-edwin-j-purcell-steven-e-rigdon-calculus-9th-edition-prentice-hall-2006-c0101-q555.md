---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q555
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 55
question_label: '55'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q555.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

In Problems 47-58, express the indicated derivative in terms of the function $F(x)$. Assume that $F$ is differentiable.

$$D_x \tan F(2x)$$

## Hint

Apply the Chain Rule in two stages: $\tan$ of an inner function, then $F$ of $2x$.

## Solution

Let $u = F(2x)$. Since $\dfrac{d}{du}\tan u = \sec^2 u$, the Chain Rule gives

$$D_x \tan F(2x) = \sec^2(F(2x)) \cdot D_x F(2x).$$

Now $D_x F(2x) = 2F'(2x)$, so

$$D_x \tan F(2x) = 2\sec^2(F(2x)) \, F'(2x).$$
