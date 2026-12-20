---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q230
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 30
question_label: '30'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q230.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

The given limit is a derivative, but of what function and at what point? (See Example 6.)

$$\lim_{x \to 3} \frac{x^3 + x - 30}{x - 3}$$

## Hint

Check that $3^3 + 3 = 30$ and compare with $\lim_{x \to 3} \dfrac{f(x) - f(3)}{x - 3}$.

## Solution

Take $f(x) = x^3 + x$, so $f(3) = 27 + 3 = 30$. The limit is
$$\lim_{x \to 3} \frac{f(x) - f(3)}{x - 3} = f'(3).$$
Since $f'(x) = 3x^2 + 1$, the value is $f'(3) = 28$. The limit is the derivative of $x^3 + x$ at $x = 3$.
