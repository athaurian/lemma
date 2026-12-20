---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q579
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 79
question_label: '79'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q579.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 134 / book p. 125)"
has_diagram: false
---

## Problem

Apply the result of Problem 77 to find $D_x|\sin x|$.

## Hint

Write $|\sin x| = |u|$ with $u = \sin x$ and use $D_x|u| = \dfrac{|u|}{u}\cdot u'$.

## Solution

Let $u = \sin x$, so $u' = \cos x$. By Problem 77, with $u \neq 0$,

$$D_x|u| = \frac{|u|}{u} \cdot u'.$$

Hence

$$D_x|\sin x| = \frac{|\sin x|}{\sin x} \cdot \cos x, \qquad \sin x \neq 0.$$

Equivalently,

$$D_x|\sin x| = \frac{\cos x \, \sin x}{|\sin x|}, \qquad \sin x \neq 0.$$
