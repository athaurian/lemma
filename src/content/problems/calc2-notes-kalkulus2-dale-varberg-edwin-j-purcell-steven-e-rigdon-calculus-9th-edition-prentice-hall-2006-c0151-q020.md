---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q020
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q020.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

In Problems 18-20, use differentials to approximate the given number (see Example 2). Compare with calculator values.

$$\sqrt[3]{26.91}$$

## Hint

Use $f(x) = \sqrt[3]{x}$ at $a = 27$ with $dx = -0.09$.

## Solution

Let $f(x) = x^{1/3}$, $a = 27$, and $dx = 26.91 - 27 = -0.09$. Since $f(27) = 3$ and $f'(x) = \frac{1}{3}x^{-2/3}$,

$$f'(27) = \frac{1}{3}(27)^{-2/3} = \frac{1}{3}\cdot\frac{1}{9} = \frac{1}{27}.$$

Thus

$$\sqrt[3]{26.91} \approx 3 + \frac{1}{27}(-0.09) = 3 - \frac{1}{300} = \frac{899}{300} \approx \boxed{2.996667}.$$

A calculator gives $\sqrt[3]{26.91} \approx 2.996663$, so the approximation is good to five decimal places.
