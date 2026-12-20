---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q142
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 42
question_label: '42'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Besides providing an easy way to differentiate products, logarithmic differentiation also provides a measure of the *relative or fractional* rate of change, defined as $y'/y$. We explore this concept in Problems 41-44.

42. Show that the relative rate of change of any polynomial approaches zero as the independent variable approaches infinity.

## Hint

Compare the degrees of $p'$ and $p$.

## Solution

Let $p(x) = a_nx^n + a_{n-1}x^{n-1} + \cdots + a_0$ with $a_n \neq 0$ and $n \ge 1$. Then
$$p'(x) = na_nx^{n-1} + (n-1)a_{n-1}x^{n-2} + \cdots + a_1,$$
which has degree $n - 1$. The relative rate of change is a ratio of polynomials,
$$\frac{p'(x)}{p(x)} = \frac{na_nx^{n-1} + \cdots}{a_nx^n + \cdots}.$$
Factoring out $x^{n-1}$ from the numerator and $x^n$ from the denominator,
$$\frac{p'(x)}{p(x)} = \frac{na_n + O(1/x)}{x\left(a_n + O(1/x)\right)} \to 0 \quad \text{as } x \to \infty.$$
The denominator has higher degree than the numerator, so the ratio approaches zero. The same argument gives zero as $x \to -\infty$.
