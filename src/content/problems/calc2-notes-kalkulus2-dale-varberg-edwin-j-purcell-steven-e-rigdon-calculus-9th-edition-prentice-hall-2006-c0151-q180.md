---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q180
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q180.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the maximum value and minimum value on the given interval:
$$s(t) = t^{2/5}; \qquad I = [-1,32]$$

## Hint

$s'(t) = \tfrac{2}{5}t^{-3/5}$ is never zero but fails to exist at $t = 0$.

## Solution

$$s'(t) = \frac{2}{5}t^{-3/5} = \frac{2}{5\sqrt[5]{t^3}} \ne 0 \text{ for } t \ne 0,$$

and $s'$ does not exist at $t = 0$. Values:

$$s(-1) = 1, \qquad s(0) = 0, \qquad s(32) = 4.$$

$$\boxed{\text{Maximum } 4 \text{ at } t = 32; \quad \text{minimum } 0 \text{ at } t = 0}$$

Critical point: $t = 0$ (singular).
