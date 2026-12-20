---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q837
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q837.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

Let $f(x) = x^{5}+2x^{3}+4x$, $-\infty < x < \infty$.

(a) Prove that $f$ has an inverse $g = f^{-1}$.
(b) Evaluate $g(7) = f^{-1}(7)$.
(c) Evaluate $g'(7)$.

## Hint

Show $f' > 0$. For (b), spot an $x$ with $f(x) = 7$. For (c), use $g'(y) = 1/f'(g(y))$.

## Solution

(a) $f'(x) = 5x^{4}+6x^{2}+4 = 5x^{4}+6x^{2}+3+1 > 0$ for all $x$, so $f$ is strictly increasing and hence one-to-one. Its range is $\mathbb{R}$ (odd-degree polynomial with positive leading coefficient), so the inverse $g = f^{-1}$ exists on $\mathbb{R}$.

(b) Since $f(1) = 1+2+4 = 7$, we get $g(7) = 1$.

(c) By the inverse function theorem, $g'(7) = \frac{1}{f'(g(7))} = \frac{1}{f'(1)}$. Now $f'(1) = 5+6+4 = 15$, so $g'(7) = \frac{1}{15}$.
