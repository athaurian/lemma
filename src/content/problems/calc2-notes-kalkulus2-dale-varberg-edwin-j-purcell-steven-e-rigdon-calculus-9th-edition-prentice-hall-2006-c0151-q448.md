---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q448
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

Use Problem 25 to show that each of the following is increasing on $(-\infty,\infty)$.

(a) $f(x) = x^3$ (b) $f(x) = x^5$ (c) $f(x) = \begin{cases} x^3, & x \le 0 \\ x, & x > 0 \end{cases}$

## Hint

In each case compute $f'$ and note that it is positive except at the single point $x = 0$; then invoke Problem 25.

## Solution

(a) $f'(x) = 3x^2 > 0$ for $x \ne 0$. By Problem 25 (with $x_0 = 0$), $f$ is increasing on $(-\infty,\infty)$.

(b) $f'(x) = 5x^4 > 0$ for $x \ne 0$. Again by Problem 25, $f$ is increasing.

(c) The function is continuous everywhere ($\lim_{x \to 0^-} x^3 = 0 = \lim_{x \to 0^+} x$) and
$$f'(x) = \begin{cases} 3x^2, & x < 0 \\ 1, & x > 0 \end{cases}$$
is positive except at $x = 0$, where the derivative exists and equals... the left derivative is $0$ and the right is $1$, so $f$ is not differentiable at $0$ but is continuous. On each side, $f' > 0$, and Problem 25 only uses $f' > 0$ off a single point, so $f$ is increasing on $(-\infty,\infty)$.

$$\boxed{(a), (b), (c) \text{ all increasing on } (-\infty, \infty)}$$
