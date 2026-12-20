---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q116
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 30
question_label: '30'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q116.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Assume that all the functions given are differentiable, and find the indicated derivative.

$$f'(t)\ \text{if}\ f(t)=h(g(t))+g^2(t)$$

## Hint

Chain rule on $h(g(t))$, and on $g^2(t)$ (outer power $2$).

## Solution

Differentiate each term with the chain rule:

$$\frac{d}{dt}h(g(t))=h'(g(t))\,g'(t),\qquad \frac{d}{dt}g^2(t)=2g(t)\,g'(t).$$

Adding,

$$\boxed{f'(t)=h'(g(t))\,g'(t)+2g(t)\,g'(t)}.$$
