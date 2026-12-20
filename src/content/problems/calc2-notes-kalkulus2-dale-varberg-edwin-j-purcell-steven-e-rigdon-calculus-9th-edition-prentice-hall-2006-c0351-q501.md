---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q501
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 47
question_label: '47'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q501.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

In Problems 39-54, find $dy/dx$.

47. $y = (\tan^{-1} x)^3$

## Hint

Apply the chain rule: the outer function is a cube and the inner function is $\tan^{-1}x$, whose derivative is $\frac{1}{1+x^2}$.

## Solution

Write $y = u^3$ with $u = \tan^{-1}x$. Then
$$\frac{dy}{dx} = 3u^2\,\frac{du}{dx} = 3(\tan^{-1}x)^2\cdot\frac{1}{1+x^2}.$$
So
$$\frac{dy}{dx} = \frac{3(\tan^{-1}x)^2}{1+x^2}.$$
