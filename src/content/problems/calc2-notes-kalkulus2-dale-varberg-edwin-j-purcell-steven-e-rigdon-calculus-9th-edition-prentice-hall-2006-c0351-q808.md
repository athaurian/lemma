---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q808
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q808.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 389 / book p. 380)
has_diagram: false
---
## Problem

In Problems 1-24, differentiate each function.

$$\tanh^{-1}(\sin x)$$

## Hint

Use $\frac{d}{dx}\tanh^{-1}u = \frac{u'}{1-u^{2}}$.

## Solution

With $u = \sin x$, $u' = \cos x$ and $1-u^{2} = 1-\sin^{2}x = \cos^{2}x$:
$$\frac{d}{dx}\tanh^{-1}(\sin x) = \frac{\cos x}{1-\sin^{2}x} = \frac{\cos x}{\cos^{2}x} = \sec x.$$
