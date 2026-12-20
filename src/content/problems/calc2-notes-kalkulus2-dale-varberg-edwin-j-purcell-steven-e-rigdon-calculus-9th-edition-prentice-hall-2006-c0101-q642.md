---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q642
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 42
question_label: '42'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q642.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 139 / book p. 130)"
has_diagram: false
---

## Problem

Repeat Problem 41 for $f(x) = (x + 1)/(x^2 + 2)$.

## Hint

Use the quotient rule three times, simplifying the numerator at each stage.

## Solution

$$f'(x) = \dfrac{(x^2 + 2) - (x + 1)(2x)}{(x^2 + 2)^2} = \dfrac{-x^2 - 2x + 2}{(x^2 + 2)^2}$$

$$f''(x) = \dfrac{(-2x - 2)(x^2 + 2) - (2x)(2)(-x^2 - 2x + 2)}{(x^2 + 2)^3} = \dfrac{2x^3 + 6x^2 - 12x - 4}{(x^2 + 2)^3}$$

$$f'''(x) = \dfrac{6(-x^4 - 4x^3 + 12x^2 + 8x - 4)}{(x^2 + 2)^4}$$

(b) At $x = 2.13$:

$$f'''(2.13) \approx 0.0271$$

(a) On $[0, 6]$ the graph of $f$ is positive and never crosses zero. It rises from $f(0) = 1/2$ to a maximum $f(\sqrt{3} - 1) = (\sqrt{3} + 1)/4 \approx 0.68$ at $x = \sqrt{3} - 1 \approx 0.73$, then falls toward $f(6) = 7/38 \approx 0.18$. The graph of $f'$ has its only zero on $[0, 6]$ at $x \approx 0.73$ and is negative for $x > 0.73$. The graph of $f''$ crosses zero at $x \approx 1.58$, and the graph of $f'''$ crosses zero at $x \approx 0.34$ and $x \approx 2.33$. All four curves flatten toward zero as $x$ grows, since $f$ and its derivatives decay like $1/x$.
