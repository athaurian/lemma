---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q018
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q018.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

In Problems 18-20, use differentials to approximate the given number (see Example 2). Compare with calculator values.

$$\sqrt{402}$$

## Hint

Use $f(x) = \sqrt{x}$ at $a = 400$ with $dx = 2$.

## Solution

Let $f(x) = \sqrt{x}$, $a = 400$, and $dx = 402 - 400 = 2$. Since $f(400) = 20$ and $f'(x) = \frac{1}{2\sqrt{x}}$,

$$f'(400) = \frac{1}{2(20)} = \frac{1}{40}.$$

Thus

$$\sqrt{402} \approx f(400) + f'(400)\,dx = 20 + \frac{2}{40} = \boxed{20.05}.$$

A calculator gives $\sqrt{402} \approx 20.049938$, so the approximation is accurate to four decimal places.
