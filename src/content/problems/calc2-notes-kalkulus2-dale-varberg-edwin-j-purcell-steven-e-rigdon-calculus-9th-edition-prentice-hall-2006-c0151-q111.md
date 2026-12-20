---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q111
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q111.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find the indicated derivative.

$$\frac{d}{dx}\left(\frac{\cot x}{\sec x^2}\right)$$

## Hint

Since $\sec x^2 = \dfrac{1}{\cos x^2}$, the quotient equals $\cot x\,\cos(x^2)$. Then use the product rule.

## Solution

Reading $\sec x^2$ as $\sec(x^2)$,

$$\frac{\cot x}{\sec(x^2)}=\cot x\cdot\cos(x^2).$$

By the product rule,

$$\frac{d}{dx}\left[\cot x\cos(x^2)\right]=(-\csc^2 x)\cos(x^2)+\cot x\cdot(-\sin(x^2)\cdot 2x)$$

$$=\boxed{-\csc^2 x\,\cos(x^2)-2x\,\cot x\,\sin(x^2)}.$$
