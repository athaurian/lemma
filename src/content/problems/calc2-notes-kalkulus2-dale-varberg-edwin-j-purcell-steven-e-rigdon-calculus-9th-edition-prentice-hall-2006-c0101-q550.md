---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q550
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 50
question_label: '50'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q550.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

In Problems 47-58, express the indicated derivative in terms of the function $F(x)$. Assume that $F$ is differentiable.

$$\frac{d}{dz}\left(\frac{1}{(F(z))^2}\right)$$

## Hint

Rewrite the expression as $(F(z))^{-2}$ and apply the Chain Rule.

## Solution

Since $\dfrac{1}{(F(z))^2} = (F(z))^{-2}$, the outer function is $u^{-2}$ with $u = F(z)$, whose derivative is $-2u^{-3}$, and $\dfrac{du}{dz} = F'(z)$. By the Chain Rule,

$$\frac{d}{dz}\left(\frac{1}{(F(z))^2}\right) = -2(F(z))^{-3} \cdot F'(z).$$

Therefore

$$\frac{d}{dz}\left(\frac{1}{(F(z))^2}\right) = \frac{-2F'(z)}{(F(z))^3}.$$
