---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q471
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 49
question_label: '49'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 199 / book p. 190)
has_diagram: false
---

## Problem

Prove that if $|f(y) - f(x)| \le M(y - x)^2$ for all $x$ and $y$ then $f$ is a constant function.

## Hint

Divide by $|y - x|$ and let $y \to x$: the bound forces every derivative $f'(x)$ to be $0$.

## Solution

For $y \ne x$, divide the given inequality by $|y - x| > 0$:
$$\left|\frac{f(y) - f(x)}{y - x}\right| \le M|y - x|.$$
Letting $y \to x$, the left side tends to $|f'(x)|$ (provided $f$ is differentiable; if $x$ is a point where $f$ is not differentiable, the quotient bound still shows the difference quotients tend to $0$, so $f'(x)$ exists and equals $0$), while the right side tends to $0$. Hence
$$|f'(x)| \le 0, \text{ i.e. } f'(x) = 0$$
for every $x$. By Problem 29, a function with zero derivative everywhere is constant.

$$\boxed{f' \equiv 0 \Rightarrow f \text{ is constant}}$$
