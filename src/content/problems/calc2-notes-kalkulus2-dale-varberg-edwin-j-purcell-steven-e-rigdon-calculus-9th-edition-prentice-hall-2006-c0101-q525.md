---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q525
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q525.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 21-28, find the indicated derivative.

$$\dfrac{d}{dt}\left(\dfrac{(3t - 2)^{3}}{t + 5}\right)$$

## Hint

Apply the quotient rule, differentiating the numerator with the Chain Rule.

## Solution

With numerator $u = (3t - 2)^{3}$ and denominator $v = t + 5$, we have $u' = 3(3t - 2)^{2}\cdot 3 = 9(3t - 2)^{2}$ and $v' = 1$. Then

$$\dfrac{d}{dt}\left(\dfrac{(3t - 2)^{3}}{t + 5}\right) = \dfrac{9(3t - 2)^{2}(t + 5) - (3t - 2)^{3}}{(t + 5)^{2}}.$$

Factor out $(3t - 2)^{2}$:

$$= \dfrac{(3t - 2)^{2}\left[9(t + 5) - (3t - 2)\right]}{(t + 5)^{2}} = \dfrac{(3t - 2)^{2}(6t + 47)}{(t + 5)^{2}}.$$
