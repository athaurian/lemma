---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q033
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q033.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

33. If $f(x) = x^{\sin x}$, find $f'(1)$.

## Hint

Logarithmic differentiation: write $\ln f(x) = \sin x\ln x$.

## Solution

$$\ln f(x) = \sin x\ln x, \qquad \frac{f'(x)}{f(x)} = \cos x\ln x + \frac{\sin x}{x}.$$

$$f'(x) = x^{\sin x}\left(\cos x\ln x + \frac{\sin x}{x}\right).$$

At $x = 1$, where $\ln 1 = 0$ and $1^{\sin 1} = 1$,

$$f'(1) = 1^{\sin 1}\left(\cos 1\cdot 0 + \frac{\sin 1}{1}\right) = \sin 1 \approx 0.841471.$$
