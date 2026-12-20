---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q108
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q108.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find the indicated derivative.

$$\frac{d}{dx}\left(\frac{\sin 3x}{\cos 5x^2}\right)$$

## Hint

Quotient rule, with the chain rule for both $\sin 3x$ and $\cos 5x^2$.

## Solution

Reading $\cos 5x^2$ as $\cos(5x^2)$, let $u=\sin 3x$ and $v=\cos(5x^2)$. Then

$$u'=3\cos 3x,\qquad v'=-\sin(5x^2)\cdot 10x .$$

By the quotient rule,

$$\frac{d}{dx}\left(\frac{\sin 3x}{\cos 5x^2}\right)=\frac{3\cos 3x\,\cos(5x^2)-\sin 3x\,(-10x\sin(5x^2))}{\cos^2(5x^2)}$$

$$=\boxed{\frac{3\cos 3x\,\cos(5x^2)+10x\,\sin 3x\,\sin(5x^2)}{\cos^2(5x^2)}}.$$
