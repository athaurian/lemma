---
id: "calc1-uas-2024-q01"
course: "calc1"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2024/2025)"
paper_slug: "calc1-uas-2024"
question_number: 1
question_label: "1"
points: 10
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2024-q01.py"
source_files:
  - "calc_01/exams/uas-2024/uas_2024_soal.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan nilai dari $a$ dan $b$ sehingga integral berikut bernilai maksimal.

$$\int_a^b (x - x^2)\, dx.$$

Hint: integral tentu akan positif ketika fungsi yang diintegralkan bernilai positif juga pada interval yang diberikan.

## Hint

The integrand $x - x^2 = x(1-x)$ is positive only between its roots. Adding any part where the integrand is negative can only lower a definite integral.

## Solution

Let $F(x) = \dfrac{x^2}{2} - \dfrac{x^3}{3}$, so that

$$\int_a^b (x - x^2)\, dx = F(b) - F(a).$$

The integrand $x(1-x)$ is positive on $0 < x < 1$, zero at $x = 0$ and $x = 1$, and negative outside $[0,1]$. For any interval $[a,b]$ with $a \le b$,

$$\int_a^b (x-x^2)\,dx = \int_{[a,b]\cap[0,1]} (x-x^2)\,dx + \int_{[a,b]\setminus[0,1]} (x-x^2)\,dx.$$

The second term is at most $0$, and the first term is at most $\int_0^1 (x-x^2)\,dx$, so the integral is maximal when the interval is exactly $[0,1]$:

$$\boxed{a = 0, \qquad b = 1}.$$

The maximum value is

$$\int_0^1 (x - x^2)\, dx = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}.$$

If reversed limits were allowed, the integral would be unbounded above, since $F(b) - F(a)$ grows without bound when $b \to -\infty$ and $a \to +\infty$. With the interval convention $a \le b$, the maximum is attained at $a = 0$, $b = 1$.
