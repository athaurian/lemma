---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q227
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q227.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

The given limit is a derivative, but of what function and at what point? (See Example 6.)

$$\lim_{h \to 0} \frac{2(5 + h)^3 - 2(5)^3}{h}$$

## Hint

Compare with $\lim_{h \to 0} \dfrac{f(5 + h) - f(5)}{h}$ and read off $f$.

## Solution

The limit has the form $\lim_{h \to 0} \dfrac{f(a + h) - f(a)}{h}$ with $a = 5$ and $f(x) = 2x^3$, because $f(5) = 2(5)^3$. It is $f'(5)$ for $f(x) = 2x^3$. Since $f'(x) = 6x^2$,
$$\lim_{h \to 0} \frac{2(5 + h)^3 - 2(5)^3}{h} = f'(5) = 6 \cdot 25 = 150.$$
