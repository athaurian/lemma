---
id: "calc2-npc-lp-05-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 27
question_label: "B7"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk atau representasi deret pangkat dari fungsi berikut.

$$f(x) = \frac{\tan^{-1}(x)}{e^{x}}$$

## Hint

Write $f(x) = \arctan(x) \, e^{-x}$ and multiply the two Maclaurin series, collecting the coefficient of $x^n$.

## Solution

$$\arctan x = \sum_{k=0}^{\infty} \frac{(-1)^{k} x^{2k+1}}{2k+1}, \qquad e^{-x} = \sum_{j=0}^{\infty} \frac{(-1)^{j} x^{j}}{j!}.$$

The coefficient of $x^{n}$ in the product comes from pairs with $2k+1+j = n$, that is $j = n-2k-1 \ge 0$, so $0 \le k \le \lfloor (n-1)/2 \rfloor$:

$$c_n = \sum_{k=0}^{\lfloor (n-1)/2 \rfloor} \frac{(-1)^{k}}{2k+1} \cdot \frac{(-1)^{n-2k-1}}{(n-2k-1)!} = \sum_{k=0}^{\lfloor (n-1)/2 \rfloor} \frac{(-1)^{n-k-1}}{(2k+1)(n-2k-1)!}.$$

Hence

$$f(x) = \sum_{n=0}^{\infty} c_n x^{n} = x - x^{2} + \frac{x^{3}}{6} + \frac{x^{4}}{6} + \frac{3x^{5}}{40} - \frac{11x^{6}}{72} - \frac{31x^{7}}{560} + \cdots$$

valid for $|x| < 1$, the radius set by the poles of $\arctan x$ at $x = \pm i$.
