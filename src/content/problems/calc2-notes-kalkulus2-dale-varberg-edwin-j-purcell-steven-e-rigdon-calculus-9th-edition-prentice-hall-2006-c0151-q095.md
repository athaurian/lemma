---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q095
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q095.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

Find the indicated derivative.

$$D_t\left(\frac{4t-5}{6t^2+2t}\right)$$

## Hint

Quotient rule with $u=4t-5$ and $v=6t^2+2t$.

## Solution

With $u=4t-5$ and $v=6t^2+2t$, so that $u'=4$ and $v'=12t+2$:

$$D_t\left(\frac{4t-5}{6t^2+2t}\right)=\frac{4(6t^2+2t)-(4t-5)(12t+2)}{(6t^2+2t)^2}.$$

The numerator is

$$24t^2+8t-(48t^2+8t-60t-10)=24t^2+8t-48t^2+52t+10=-24t^2+60t+10,$$

so

$$\boxed{\frac{-24t^2+60t+10}{(6t^2+2t)^2}}.$$
