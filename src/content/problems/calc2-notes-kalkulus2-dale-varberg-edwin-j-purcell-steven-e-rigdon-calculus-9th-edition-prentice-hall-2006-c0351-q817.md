---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q817
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q817.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 389 / book p. 380)
has_diagram: false
---
## Problem

In Problems 1-24, differentiate each function.

$$2\cos^{-1}\sqrt{x}$$

## Hint

$\frac{d}{dx}\cos^{-1}u = -\frac{u'}{\sqrt{1-u^{2}}}$.

## Solution

With $u = \sqrt{x}$, $u' = \frac{1}{2\sqrt{x}}$:
$$\frac{d}{dx}2\cos^{-1}\sqrt{x} = 2\cdot\left(-\frac{1}{\sqrt{1-x}}\cdot\frac{1}{2\sqrt{x}}\right) = -\frac{1}{\sqrt{x}\sqrt{1-x}}.$$
