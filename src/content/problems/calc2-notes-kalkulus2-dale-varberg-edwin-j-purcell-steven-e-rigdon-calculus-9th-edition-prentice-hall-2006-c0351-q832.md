---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q832
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 32
question_label: '32'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q832.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

In Problems 25-34, find the antiderivative of each function and verify your result by differentiation.

$$\frac{\cos x}{1+\sin^{2}x}$$

## Hint

Substitute $u = \sin x$ to reach $\int\frac{du}{1+u^{2}}$.

## Solution

With $u = \sin x$, $du = \cos x\,dx$:
$$\int\frac{\cos x}{1+\sin^{2}x}\,dx = \int\frac{du}{1+u^{2}} = \tan^{-1}u + C = \tan^{-1}(\sin x) + C.$$
Check: $\frac{d}{dx}\tan^{-1}(\sin x) = \frac{\cos x}{1+\sin^{2}x}$.
