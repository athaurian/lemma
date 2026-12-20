---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q228
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q228.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

The given limit is a derivative, but of what function and at what point? (See Example 6.)

$$\lim_{h \to 0} \frac{(3 + h)^2 + 2(3 + h) - 15}{h}$$

## Hint

Since $15 = 3^2 + 2 \cdot 3$, compare with $\lim_{h \to 0} \dfrac{f(3 + h) - f(3)}{h}$.

## Solution

Take $f(x) = x^2 + 2x$, so $f(3) = 9 + 6 = 15$. Then the limit is
$$\lim_{h \to 0} \frac{f(3 + h) - f(3)}{h} = f'(3).$$
Since $f'(x) = 2x + 2$, the value is $f'(3) = 8$. The limit is the derivative of $x^2 + 2x$ at $x = 3$.
