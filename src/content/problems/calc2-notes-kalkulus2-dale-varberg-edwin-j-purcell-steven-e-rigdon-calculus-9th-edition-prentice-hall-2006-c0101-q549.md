---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q549
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 49
question_label: '49'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q549.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

In Problems 47-58, express the indicated derivative in terms of the function $F(x)$. Assume that $F$ is differentiable.

$$D_t((F(t))^{-2})$$

## Hint

This is a power of the inner function $F(t)$: apply the Chain Rule, then multiply by $F'(t)$.

## Solution

Write the outer function as $u^{-2}$ with $u = F(t)$. Then the outer derivative is $-2u^{-3}$ and $\dfrac{du}{dt} = F'(t)$. By the Chain Rule,

$$D_t((F(t))^{-2}) = -2(F(t))^{-3} \cdot F'(t).$$

Therefore

$$D_t((F(t))^{-2}) = \frac{-2F'(t)}{(F(t))^3}.$$
