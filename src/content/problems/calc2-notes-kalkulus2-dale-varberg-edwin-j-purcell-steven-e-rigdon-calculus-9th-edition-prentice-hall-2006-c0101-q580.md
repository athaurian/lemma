---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q580
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 80
question_label: '80'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q580.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 134 / book p. 125)"
has_diagram: false
---

## Problem

In Chapter 6 we will study a function $L$ satisfying $L'(x) = 1/x$. Find each of the following derivatives.

(a) $D_x(L(x^2))$ (b) $D_x(L(\cos^4 x))$

## Hint

Apply the Chain Rule with outer derivative $L'(u) = 1/u$, where $u$ is the inner function.

## Solution

(a) With $u = x^2$, $u' = 2x$:

$$D_x(L(x^2)) = L'(x^2) \cdot 2x = \frac{2x}{x^2} = \frac{2}{x}, \qquad x \neq 0.$$

(b) With $u = \cos^4 x$, $u' = 4\cos^3 x \cdot (-\sin x)$:

$$D_x(L(\cos^4 x)) = L'(\cos^4 x) \cdot 4\cos^3 x(-\sin x) = \frac{-4\cos^3 x \sin x}{\cos^4 x} = -4\tan x,$$

for $\cos x \neq 0$.
