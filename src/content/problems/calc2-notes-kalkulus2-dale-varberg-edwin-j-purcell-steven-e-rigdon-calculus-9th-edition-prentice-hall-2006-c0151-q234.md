---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q234
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q234.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

What conditions on $a$, $b$, and $c$ will make $f(x) = ax^3 + bx^2 + cx + d$ always increasing?

## Hint

$f$ is increasing when $f'(x) = 3ax^2 + 2bx + c \ge 0$ for all $x$ (with zeros only at isolated points). Analyze this quadratic in $x$.

## Solution

$$f'(x) = 3ax^2 + 2bx + c.$$

We need $f'(x) \ge 0$ for all $x$.

**First, $a > 0$ is necessary.** If $a < 0$, then for $|x|$ large $f'(x) = 3ax^2 + \cdots \to -\infty$, so $f$ is eventually decreasing. If $a = 0$, then $f' = 2bx + c$ is nonnegative for all $x$ only when $b = 0$ and $c \ge 0$ (strictly increasing when $c > 0$).

**Now assume $a > 0$.** The quadratic $f'$ opens upward, so it is nonnegative everywhere exactly when its minimum is nonnegative. The vertex is at $x = -\dfrac{b}{3a}$, and

$$f'\left(-\frac{b}{3a}\right) = \frac{3ac - b^2}{3a}.$$

Since $3a > 0$, this minimum is $\ge 0$ exactly when

$$b^2 \le 3ac.$$

When $b^2 < 3ac$ the derivative is strictly positive everywhere; when $b^2 = 3ac$ it vanishes at the single point $x = -\frac{b}{3a}$ and is positive elsewhere, so $f$ is still increasing (nondecreasing with a horizontal inflection).

**Conclusion.** $f$ is always increasing precisely when

$$\boxed{a > 0 \text{ and } b^2 \le 3ac}$$

(with the degenerate case $a = b = 0$, $c \ge 0$ when $f$ is linear).
