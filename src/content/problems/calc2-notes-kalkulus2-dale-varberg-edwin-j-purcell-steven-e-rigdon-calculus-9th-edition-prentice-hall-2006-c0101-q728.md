---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q728
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q728.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

In Problems 19-32, find $dy/dx$.

28. $y = \sqrt{x^2\cos x}$

## Hint

Apply the Chain Rule, and use the Product Rule for the inner derivative of $x^2\cos x$.

## Solution

Write $y = (x^2\cos x)^{1/2}$. By the Chain Rule and the Product Rule,

$$\frac{dy}{dx} = \frac{1}{2}(x^2\cos x)^{-1/2}\left(2x\cos x - x^2\sin x\right) = \frac{2x\cos x - x^2\sin x}{2\sqrt{x^2\cos x}}.$$
