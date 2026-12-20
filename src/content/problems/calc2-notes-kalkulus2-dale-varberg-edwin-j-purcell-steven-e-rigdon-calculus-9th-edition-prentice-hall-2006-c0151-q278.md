---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q278
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q278.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find, if possible, the (global) maximum and minimum values of the given function on the indicated interval.

$$f(x) = \frac{64}{\sin x} + \frac{27}{\cos x} \text{ on } \left(0, \frac{\pi}{2}\right)$$

## Hint

Set $f'(x) = 0$: it is equivalent to $\tan^3 x = \frac{64}{27}$, so $\tan x = \frac{4}{3}$.

## Solution

$$f'(x) = -\frac{64\cos x}{\sin^2 x} + \frac{27\sin x}{\cos^2 x} = \frac{27\sin^3 x - 64\cos^3 x}{\sin^2 x\cos^2 x}.$$

$f' = 0$ requires $27\sin^3 x = 64\cos^3 x$, i.e.

$$\tan^3 x = \frac{64}{27} \;\Longrightarrow\; \tan x = \frac{4}{3}.$$

In $(0, \tfrac{\pi}{2})$ this is one point $x_0$, where $\sin x_0 = \tfrac{4}{5}$ and $\cos x_0 = \tfrac{3}{5}$. For $x < x_0$ the numerator is negative and for $x > x_0$ positive, so $x_0$ gives the global minimum on the open interval.

$$f(x_0) = \frac{64}{4/5} + \frac{27}{3/5} = 80 + 45 = 125.$$

Moreover $f(x) \to \infty$ as $x \to 0^+$ or $x \to \tfrac{\pi}{2}^-$. Hence

$$\boxed{\text{global minimum } 125 \text{ at } x = \arctan\frac{4}{3}}$$

and there is no global maximum.
