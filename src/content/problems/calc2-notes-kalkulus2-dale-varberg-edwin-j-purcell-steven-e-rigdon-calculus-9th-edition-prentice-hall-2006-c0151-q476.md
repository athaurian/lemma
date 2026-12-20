---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q476
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 54
question_label: '54'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q476.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 199 / book p. 190)
has_diagram: false
---

## Problem

Show that if an object's position function is given by $s(t) = at^2 + bt + c$, then the average velocity over the interval $[A,B]$ is equal to the instantaneous velocity at the midpoint of $[A,B]$.

## Hint

Average velocity is $\frac{s(B)-s(A)}{B-A}$; instantaneous velocity is $s'(t) = 2at + b$. Evaluate both.

## Solution

Average velocity:
$$\bar v = \frac{s(B) - s(A)}{B - A} = \frac{a(B^2 - A^2) + b(B-A)}{B-A} = a(A+B) + b.$$
Instantaneous velocity at the midpoint $t = \frac{A+B}{2}$:
$$s'\left(\tfrac{A+B}{2}\right) = 2a \cdot \frac{A+B}{2} + b = a(A+B) + b.$$
They are equal.

$$\boxed{\bar v = a(A+B) + b = s'\left(\tfrac{A+B}{2}\right)}$$
