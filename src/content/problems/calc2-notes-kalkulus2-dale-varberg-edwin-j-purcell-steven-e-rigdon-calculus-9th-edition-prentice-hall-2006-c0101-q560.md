---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q560
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 60
question_label: '60'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q560.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

Given that $F(0) = 2$ and $F'(0) = -1$, find $G'(0)$ where $G(x) = \dfrac{x}{1 + \sec F(2x)}$.

## Hint

Use the Quotient Rule together with the Chain Rule for $\sec F(2x)$, then substitute $x = 0$.

## Solution

Write $G(x) = \dfrac{x}{h(x)}$ with $h(x) = 1 + \sec F(2x)$. By the Quotient Rule,

$$G'(x) = \frac{1 \cdot h(x) - x \cdot h'(x)}{(h(x))^2}.$$

Since $h'(x) = \sec F(2x)\tan F(2x) \cdot 2F'(2x)$, at $x = 0$ we have $F(2 \cdot 0) = F(0) = 2$ and $F'(0) = -1$, so

$$h(0) = 1 + \sec 2, \qquad h'(0) = \sec 2 \tan 2 \cdot 2(-1) = -2\sec 2 \tan 2.$$

The second term of the numerator carries the factor $x = 0$, so

$$G'(0) = \frac{1 + \sec 2 - 0}{(1 + \sec 2)^2} = \frac{1}{1 + \sec 2}.$$

With $\cos 2 \approx -0.416$, $\sec 2 \approx -2.403$, hence

$$G'(0) = \frac{\cos 2}{1 + \cos 2} \approx -0.713.$$
