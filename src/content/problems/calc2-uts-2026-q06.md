---
id: "calc2-uts-2026-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Kalkulus 2 (Semester Genap 2025/2026)"
paper_slug: "calc2-uts-2026"
question_number: 6
question_label: "6"
points: 15
language: "id"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(UTS)/CamScanner 07-07-2026 23.09.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan $f(x) = (1+x)^p$

(a) Buktikan teorema binomial series yang sudah Anda pelajari benar, yaitu dengan menunjukkan bahwa $f(x) = 1 + \binom{p}{1}x + \binom{p}{2}x^2 + \ldots$ konvergen untuk sembarang $p$ dan $|x| < 1$

(b) Jika diberikan $p = \frac{3}{2}$, representasikan $f(x)$ dalam deret Maclaurin menggunakan teorema deret binomial tersebut, dan gunakan deret tersebut untuk menunjukkan $\lim_{x\to 0} f(x) = 1$.

## Hint

For (a) apply the ratio test to the coefficients $\binom{p}{n}$, then identify the sum by differentiating and using the identity $(1+x)g'(x) = pg(x)$. For (b) substitute $p = 3/2$ into $\binom{p}{n} = \frac{p(p-1)\cdots(p-n+1)}{n!}$.

## Solution

**(a)** Let $c_n = \binom{p}{n} = \dfrac{p(p-1)\cdots(p-n+1)}{n!}$ for $n \ge 1$ and $c_0 = 1$. Since $c_{n+1} = c_n\dfrac{p-n}{n+1}$, the ratio of consecutive terms of $\sum c_n x^n$ is
$$
\left|\frac{c_{n+1}x^{n+1}}{c_n x^n}\right| = \left|\frac{p-n}{n+1}\right||x| \longrightarrow |x|.
$$
By the ratio test the series converges absolutely for $|x| < 1$ (and diverges for $|x| > 1$), for every real $p$. If $p$ is a nonnegative integer, then $c_n = 0$ for $n > p$ and the series is a polynomial, which converges everywhere. This proves convergence on $|x| < 1$ for any $p$.

To identify the sum, let $g(x) = \sum_{n=0}^{\infty} c_n x^n$ on $(-1,1)$. Termwise differentiation is valid inside the interval of convergence, so $g'(x) = \sum_{n=1}^{\infty} n c_n x^{n-1}$. The coefficient of $x^n$ in $(1+x)g'(x)$ is
$$
(n+1)c_{n+1} + n c_n = (n+1)\frac{p-n}{n+1}c_n + n c_n = (p-n)c_n + n c_n = p\,c_n,
$$
which means $(1+x)g'(x) = p\,g(x)$ and $g(0) = 1$. The function $h(x) = (1+x)^p$ satisfies the same relation, since $h'(x) = p(1+x)^{p-1}$ gives $(1+x)h'(x) = p\,h(x)$ and $h(0) = 1$. On $(-1,1)$, where $1+x > 0$,
$$
\left(\frac{g}{(1+x)^p}\right)' = \frac{(1+x)g' - p\,g}{(1+x)^{p+1}} = 0,
$$
so $\dfrac{g}{(1+x)^p}$ is constant, equal to $1$ at $x = 0$. Therefore $g(x) = (1+x)^p = f(x)$ for $|x| < 1$.

**(b)** For $p = \frac32$,
$$
\binom{p}{n} = \frac{\frac32 \cdot \frac12 \cdot \left(-\frac12\right) \cdots \left(\frac32 - n + 1\right)}{n!},
$$
which gives
$$
\binom{3/2}{1} = \frac32, \quad \binom{3/2}{2} = \frac{3}{8}, \quad \binom{3/2}{3} = -\frac{1}{16}, \quad \binom{3/2}{4} = \frac{3}{128}.
$$
Hence the Maclaurin series is
$$
f(x) = (1+x)^{3/2} = 1 + \frac32 x + \frac38 x^2 - \frac{1}{16}x^3 + \frac{3}{128}x^4 - \cdots, \qquad |x| < 1.
$$
Because the power series is continuous at $x = 0$, and every term with a positive power of $x$ equals $0$ there,
$$
\lim_{x\to 0} f(x) = 1 + 0 + 0 + \cdots = 1,
$$
in agreement with the direct value $(1+0)^{3/2} = 1$.
