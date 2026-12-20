---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q112
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q112.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find the indicated derivative.

$$D_t\left(\frac{4t\sin t}{\cos t-\sin t}\right)$$

## Hint

Quotient rule with $u=4t\sin t$ (product rule) and $v=\cos t-\sin t$.

## Solution

Let $u=4t\sin t$, so $u'=4\sin t+4t\cos t$, and $v=\cos t-\sin t$, so $v'=-\sin t-\cos t$. Then

$$D_t\left(\frac{4t\sin t}{\cos t-\sin t}\right)=\frac{(4\sin t+4t\cos t)(\cos t-\sin t)-4t\sin t(-\sin t-\cos t)}{(\cos t-\sin t)^2}.$$

Expanding the numerator:

$$4\sin t\cos t-4\sin^2 t+4t\cos^2 t-4t\sin t\cos t+4t\sin^2 t+4t\sin t\cos t$$

$$=4\sin t\cos t-4\sin^2 t+4t .$$

Hence

$$\boxed{\frac{4t+4\sin t\cos t-4\sin^2 t}{(\cos t-\sin t)^2}}.$$

(Equivalently, since $4\sin t\cos t-4\sin^2 t=4\sin t(\cos t-\sin t)$, the result is $\dfrac{4t}{(\cos t-\sin t)^2}+\dfrac{4\sin t}{\cos t-\sin t}$.)
