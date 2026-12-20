---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q581
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 81
question_label: '81'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q581.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 134 / book p. 125)"
has_diagram: false
---

## Problem

Let $f(0) = 0$ and $f'(0) = 2$. Find the derivative of $f(f(f(f(x))))$ at $x = 0$.

## Hint

Apply the Chain Rule three times: each layer of $f$ contributes a factor $f'$ evaluated at the inner argument, and every inner argument equals $f(0) = 0$ at $x = 0$.

## Solution

By the Chain Rule,

$$\frac{d}{dx}f(f(f(f(x)))) = f'(f(f(f(x)))) \cdot f'(f(f(x))) \cdot f'(f(x)) \cdot f'(x).$$

At $x = 0$, since $f(0) = 0$, every argument of $f'$ equals $0$. Hence

$$\left.\frac{d}{dx}f(f(f(f(x))))\right|_{x=0} = f'(0)^4 = 2^4 = 16.$$
