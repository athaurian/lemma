---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q146
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Review and Preview Problems (Chapter 2)
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-rp2
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q146.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 159 / book p. 150)
has_diagram: false
---

## Problem

Find the derivative $f'(x)$ of the given function:

$$f(x) = \frac{\sec x}{x}$$

## Hint

Use the quotient rule, remembering that $\dfrac{d}{dx}\sec x = \sec x \tan x$.

## Solution

By the quotient rule,

$$
f'(x) = \frac{x\cdot \frac{d}{dx}(\sec x) - \sec x \cdot \frac{d}{dx}(x)}{x^2}
= \frac{x\sec x \tan x - \sec x}{x^2}.
$$

$$\boxed{f'(x) = \frac{\sec x\,(x\tan x - 1)}{x^2}}$$
