---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q117
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 31
question_label: '31'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q117.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Assume that all the functions given are differentiable, and find the indicated derivative.

$$G''(x)\ \text{if}\ G(x)=F(r(x)+s(x))+s(x)$$

## Hint

First compute $G'$ with the chain rule on $F(r(x)+s(x))$, then differentiate again, using the chain and product rules on the result.

## Solution

First derivative:

$$G'(x)=F'(r(x)+s(x))\,(r'(x)+s'(x))+s'(x).$$

Differentiate again, using the product rule on $F'(r+s)(r'+s')$:

$$G''(x)=F''(r(x)+s(x))\,(r'(x)+s'(x))^2+F'(r(x)+s(x))\,(r''(x)+s''(x))+s''(x).$$

So

$$\boxed{G''(x)=F''(r(x)+s(x))\,(r'(x)+s'(x))^2+F'(r(x)+s(x))\,(r''(x)+s''(x))+s''(x)}.$$
