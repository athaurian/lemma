---
id: "calc1-ti-04-q04"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 4 Kalkulus 1"
paper_slug: "calc1-ti-04"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-ti-04-q04.py"
source_files:
  - "calc_01/assignments/ti_04.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui:

$$f(x) = \frac{a(11x+23a)}{(x+a)(x+3a)(2a-x)}$$

dengan $a$ adalah konstanta positif.

a. Nyatakan $f(x)$ dalam bentuk pecahan parsial

b. Tentukan nilai $\displaystyle\int_0^a f(x)\,dx$

## Hint

Write $f(x) = \dfrac{A}{x+a} + \dfrac{B}{x+3a} + \dfrac{C}{2a-x}$ and evaluate each numerator by substituting the roots of the corresponding denominator factor.

## Solution

**Part a: partial fractions.**
Set

$$\frac{a(11x+23a)}{(x+a)(x+3a)(2a-x)} = \frac{A}{x+a} + \frac{B}{x+3a} + \frac{C}{2a-x}.$$

Multiplying by $(x+a)(x+3a)(2a-x)$,

$$a(11x+23a) = A(x+3a)(2a-x) + B(x+a)(2a-x) + C(x+a)(x+3a).$$

Substitute $x = -a$:

$$a(-11a+23a) = A(2a)(3a) \implies 12a^2 = 6a^2 A \implies A = 2.$$

Substitute $x = -3a$:

$$a(-33a+23a) = B(-2a)(5a) \implies -10a^2 = -10a^2 B \implies B = 1.$$

Substitute $x = 2a$:

$$a(22a+23a) = C(3a)(5a) \implies 45a^2 = 15a^2 C \implies C = 3.$$

So

$$f(x) = \boxed{\frac{2}{x+a} + \frac{1}{x+3a} + \frac{3}{2a-x}}.$$

**Part b: the definite integral.**
An antiderivative is

$$\int f(x)\,dx = 2\ln(x+a) + \ln(x+3a) - 3\ln(2a-x).$$

Evaluate from $0$ to $a$:

$$\int_0^a f(x)\,dx = \Bigl[2\ln(x+a) + \ln(x+3a) - 3\ln(2a-x)\Bigr]_0^a.$$

At $x = a$ the antiderivative equals

$$2\ln(2a) + \ln(4a) - 3\ln(a).$$

At $x = 0$ it equals

$$2\ln(a) + \ln(3a) - 3\ln(2a).$$

Subtracting,

$$\int_0^a f(x)\,dx = 2\ln 2 + \ln\frac{4}{3} + 3\ln 2 = 5\ln 2 + \ln\frac43 = \boxed{\ln\frac{128}{3}}.$$
