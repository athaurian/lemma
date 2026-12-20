---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q235
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 35
question_label: '35'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q235.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

The given limit is a derivative, but of what function and at what point? (See Example 6.)

$$\lim_{h \to 0} \frac{\cos(x + h) - \cos x}{h}$$

## Hint

This is exactly the difference quotient of $f(x) = \cos x$ at the point $x$.

## Solution

The limit is $\lim_{h \to 0} \dfrac{f(x + h) - f(x)}{h}$ with $f(x) = \cos x$, that is, the derivative of the cosine at the point $x$. Since $f'(x) = -\sin x$,
$$\lim_{h \to 0} \frac{\cos(x + h) - \cos x}{h} = -\sin x.$$
