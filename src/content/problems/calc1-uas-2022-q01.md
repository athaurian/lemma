---
id: "calc1-uas-2022-q01"
course: "calc1"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2022/2023)"
paper_slug: "calc1-uas-2022"
question_number: 1
question_label: "1"
points: 20
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2022-q01.py"
source_files:
  - "calc_01/exams/uas-2022/uas_2022_soal.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Didefinisikan

$$f(x) = \frac{13}{(x^2+2x+5)(x-2)}$$

Misalkan $R$ adalah daerah yang berada di antara kurva $f$, $x = 0$, $x = 1$, dan sumbu $x$. Tentukanlah luas daerah $R$.

## Hint

On $[0,1]$ the factor $x-2$ is negative while $x^2+2x+5$ is positive, so $f < 0$ there and the area equals $-\int_0^1 f(x)\,dx$. Split the integrand with partial fractions, then complete the square, $x^2+2x+5 = (x+1)^2+4$, to reach an arctangent.

## Solution

On $[0,1]$ we have $x^2+2x+5 > 0$ and $x-2 < 0$, hence $f(x) < 0$. The area of $R$ is therefore

$$A = \int_0^1 (0 - f(x))\,dx = -\int_0^1 \frac{13}{(x^2+2x+5)(x-2)}\,dx.$$

Partial fractions give

$$\frac{13}{(x^2+2x+5)(x-2)} = \frac{-x-4}{x^2+2x+5} + \frac{1}{x-2},$$

which one checks by clearing denominators:
$(-x-4)(x-2) + (x^2+2x+5) = -x^2+2x-4x+8+x^2+2x+5 = 13$.

Since $x^2+2x+5 = (x+1)^2+4$,

$$\int \frac{-x-4}{x^2+2x+5}\,dx = -\frac{1}{2}\ln(x^2+2x+5) - \frac{3}{2}\arctan\left(\frac{x+1}{2}\right),$$

because the first part handles the derivative $2x+2$ of the denominator and the remaining constant numerator $3$ becomes an arctangent. Together with $\int \frac{dx}{x-2} = \ln|x-2|$, an antiderivative is

$$F(x) = -\frac{1}{2}\ln(x^2+2x+5) - \frac{3}{2}\arctan\left(\frac{x+1}{2}\right) + \ln|x-2|.$$

Evaluate at the endpoints. At $x = 1$:

$$F(1) = -\frac{1}{2}\ln 8 - \frac{3}{2}\cdot\frac{\pi}{4} + \ln 1 = -\frac{3}{2}\ln 2 - \frac{3\pi}{8}.$$

At $x = 0$:

$$F(0) = -\frac{1}{2}\ln 5 - \frac{3}{2}\arctan\left(\frac{1}{2}\right) + \ln 2.$$

Subtracting,

$$\int_0^1 f(x)\,dx = F(1) - F(0) = -\frac{5}{2}\ln 2 + \frac{1}{2}\ln 5 - \frac{3\pi}{8} + \frac{3}{2}\arctan\left(\frac{1}{2}\right) \approx -1.4108.$$

Therefore

$$A = - \int_0^1 f(x)\,dx = \boxed{\frac{5}{2}\ln 2 - \frac{1}{2}\ln 5 + \frac{3\pi}{8} - \frac{3}{2}\arctan\left(\frac{1}{2}\right)} \approx 1.4108.$$
