---
id: "calc1-uas-2023-q03"
course: "calc1"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2023/2024)"
paper_slug: "calc1-uas-2023"
question_number: 3
question_label: "3a-b"
points: 20
language: "id"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2023-q03.py"
source_files:
  - "calc_01/exams/uas-2023/uas_2023_soal.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

(a) (10 poin) Hitunglah

$$\int_1^\infty \frac{-2}{x\bigl(\ln(x^2)+1\bigr)^2}\,dx$$

(b) (10 poin) Hitunglah

$$\int_0^1 \frac{2x}{\sqrt{4-(x^2-2)^2}}\,dx$$

## Hint

In part (a), notice that the numerator is the derivative of $\frac{1}{\ln(x^2)+1}$ up to the constant. In part (b), substitute $u = x^2 - 2$ and compare the result with the derivative of $\arcsin$.

## Solution

**Part (a).** For $x > 0$, $\ln(x^2) = 2\ln x$. Set $u = \ln(x^2)+1$, so $du = \frac{2}{x}\,dx$. Then

$$\int \frac{-2}{x\bigl(\ln(x^2)+1\bigr)^2}\,dx = -\int \frac{du}{u^2} = \frac{1}{u} + C = \frac{1}{\ln(x^2)+1} + C.$$

As an improper integral,

$$\int_1^\infty \frac{-2}{x\bigl(\ln(x^2)+1\bigr)^2}\,dx = \lim_{b\to\infty} \left[\frac{1}{\ln(x^2)+1}\right]_1^b = 0 - 1 = \boxed{-1}.$$

The limit is $0$ because $\ln(b^2)+1 \to \infty$. The integral converges to $-1$.

**Part (b).** Substitute $u = x^2 - 2$, $du = 2x\,dx$. When $x = 0$, $u = -2$, and when $x = 1$, $u = -1$. The integral becomes

$$\int_0^1 \frac{2x}{\sqrt{4-(x^2-2)^2}}\,dx = \int_{-2}^{-1} \frac{du}{\sqrt{4-u^2}} = \left[\arcsin\left(\frac{u}{2}\right)\right]_{-2}^{-1}.$$

Since $\arcsin\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$ and $\arcsin(-1) = -\frac{\pi}{2}$,

$$\int_0^1 \frac{2x}{\sqrt{4-(x^2-2)^2}}\,dx = -\frac{\pi}{6} + \frac{\pi}{2} = \boxed{\frac{\pi}{3}}.$$
