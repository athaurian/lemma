---
id: "calc1-slides-06-q32"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 32
question_label: "Latihan"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q32.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 53)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Selesaikan integral tak tentu berikut

1. $$\int \frac{2}{x^2+3x}\,dx$$
2. $$\int \frac{x^3}{x^2+x-2}\,dx$$
3. $$\int \frac{3x+2}{x^3+3x^2+3x+1}\,dx$$
4. $$\int \frac{2x^2+x-8}{x^3+4x}\,dx$$
5. $$\int \frac{x^3-6x^2+11x-6}{4x^3-28x^2+56x-32}\,dx$$

## Hint

Items 2 and 5 are improper rational functions, so divide first. Item 3 has the repeated linear factor $(x+1)^3$, and item 4 has an irreducible quadratic factor $x^2+4$.

## Solution

**1.** $\dfrac{2}{x(x+3)} = \dfrac{2}{3}\left(\dfrac{1}{x}-\dfrac{1}{x+3}\right)$, so

$$\int\frac{2}{x^2+3x}\,dx = \frac{2}{3}\ln|x|-\frac{2}{3}\ln|x+3|+C = \boxed{\frac{2}{3}\ln\left|\frac{x}{x+3}\right|+C}.$$

**2.** Division yields $\dfrac{x^3}{x^2+x-2} = x-1+\dfrac{3x-2}{(x-1)(x+2)}$, and $\dfrac{3x-2}{(x-1)(x+2)} = \dfrac{1/3}{x-1}+\dfrac{8/3}{x+2}$. Therefore

$$\int\frac{x^3}{x^2+x-2}\,dx = \boxed{\frac{x^2}{2}-x+\frac{1}{3}\ln|x-1|+\frac{8}{3}\ln|x+2|+C}.$$

**3.** Since $x^3+3x^2+3x+1 = (x+1)^3$, substitute $u = x+1$,

$$\int\frac{3x+2}{(x+1)^3}\,dx = \int\frac{3u-1}{u^3}\,du = -\frac{3}{u}+\frac{1}{2u^2}+C = \boxed{-\frac{3}{x+1}+\frac{1}{2(x+1)^2}+C}.$$

**4.** $\dfrac{2x^2+x-8}{x\left(x^2+4\right)} = -\dfrac{2}{x}+\dfrac{4x+1}{x^2+4}$, so

$$\int\frac{2x^2+x-8}{x^3+4x}\,dx = \boxed{-2\ln|x|+2\ln\left(x^2+4\right)+\frac{1}{2}\tan^{-1}\frac{x}{2}+C}.$$

**5.** The denominator factors as $4(x-1)(x-2)(x-4)$ and the numerator as $(x-1)(x-2)(x-3)$, so the integrand is $\dfrac{x-3}{4(x-4)} = \dfrac{1}{4}+\dfrac{1}{4(x-4)}$. Therefore

$$\int\frac{x^3-6x^2+11x-6}{4x^3-28x^2+56x-32}\,dx = \boxed{\frac{x}{4}+\frac{1}{4}\ln|x-4|+C}.$$
