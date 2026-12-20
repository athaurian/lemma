---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q416
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q416.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 126 / book p. 117)"
has_diagram: false
---

## Problem

In Problems 1-18, find $D_x y$.

$$y = \frac{x\cos x + \sin x}{x^2 + 1}$$

## Hint

Apply the Quotient Rule, using the Product Rule on the numerator.

## Solution

With $u = x\cos x + \sin x$ and $v = x^2 + 1$,

$$u' = \cos x - x\sin x + \cos x = 2\cos x - x\sin x, \qquad v' = 2x.$$

$$D_x y = \frac{(2\cos x - x\sin x)(x^2 + 1) - (x\cos x + \sin x)(2x)}{(x^2 + 1)^2}.$$

Expanding the numerator,

$$2x^2\cos x + 2\cos x - x^3\sin x - x\sin x - 2x^2\cos x - 2x\sin x = 2\cos x - (x^3 + 3x)\sin x,$$

so

$$D_x y = \frac{2\cos x - (x^3 + 3x)\sin x}{(x^2 + 1)^2}.$$
