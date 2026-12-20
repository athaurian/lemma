---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q819
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q819.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 389 / book p. 380)
has_diagram: false
---
## Problem

In Problems 1-24, differentiate each function.

$$2\csc e^{\ln\sqrt{x}}$$

## Hint

Simplify $e^{\ln\sqrt{x}} = \sqrt{x}$ first.

## Solution

For $x > 0$, $e^{\ln\sqrt{x}} = \sqrt{x}$, so the function is $2\csc\sqrt{x}$ and
$$\frac{d}{dx}2\csc\sqrt{x} = 2\left(-\csc\sqrt{x}\cot\sqrt{x}\right)\cdot\frac{1}{2\sqrt{x}} = -\frac{\csc\sqrt{x}\cot\sqrt{x}}{\sqrt{x}}.$$
