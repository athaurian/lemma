---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q109
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q109.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find $f'(2)$ if $f(x)=(x^2-1)^2(3x^3-4x)$.

## Hint

Product rule, with the chain rule on $(x^2-1)^2$. Evaluate all factors at $x=2$ before multiplying.

## Solution

By the product and chain rules,

$$f'(x)=2(x^2-1)(2x)(3x^3-4x)+(x^2-1)^2(9x^2-4).$$

At $x=2$: $x^2-1=3$, $2x=4$, $3x^3-4x=24-8=16$, $9x^2-4=32$. Hence

$$f'(2)=2\cdot 3\cdot 4\cdot 16+3^2\cdot 32=384+288=\boxed{672}.$$
