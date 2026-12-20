---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q810
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q810.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 389 / book p. 380)
has_diagram: false
---
## Problem

In Problems 1-24, differentiate each function.

$$2\sin^{-1}\sqrt{3x}$$

## Hint

$\frac{d}{dx}\sin^{-1}u = \frac{u'}{\sqrt{1-u^{2}}}$ with $u = \sqrt{3x}$.

## Solution

Here $u = \sqrt{3x}$, $u' = \frac{3}{2\sqrt{3x}}$ and $1-u^{2} = 1-3x$:
$$\frac{d}{dx}2\sin^{-1}\sqrt{3x} = 2\cdot\frac{1}{\sqrt{1-3x}}\cdot\frac{3}{2\sqrt{3x}} = \frac{3}{\sqrt{3x}\sqrt{1-3x}}.$$
