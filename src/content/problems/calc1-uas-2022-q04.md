---
id: "calc1-uas-2022-q04"
course: "calc1"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2022/2023)"
paper_slug: "calc1-uas-2022"
question_number: 4
question_label: "4"
points: 15
language: "id"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2022-q04.py"
source_files:
  - "calc_01/exams/uas-2022/uas_2022_soal.pdf (p. 6)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The source does not print numerical values for the interval [a, b], so the average value is answered as a formula in a and b."
---

## Problem

Diberikan fungsi $f$ yang merupakan fungsi yang kontinu pada interval $[a, b]$ sebagai berikut.

$$f(x) = \sin(\ln x)$$

Gunakanlah teorema nilai rata-rata pada integral untuk menentukan nilai rata-rata dari fungsi $f$.

## Hint

The mean value theorem for integrals says that for some $c \in [a,b]$, $f(c)$ equals the average value $\frac{1}{b-a}\int_a^b f(x)\,dx$. To evaluate the integral, substitute $u = \ln x$ (so $x = e^u$, $dx = e^u\,du$) and integrate $e^u\sin u$ by parts.

## Solution

Because $\ln x$ requires $x > 0$ and $f$ is given as continuous on $[a,b]$, necessarily $0 < a < b$.

The mean value theorem for integrals states that there exists $c \in [a,b]$ with

$$f(c) = \frac{1}{b-a}\int_a^b f(x)\,dx,$$

and this common value is the average value of $f$ on $[a,b]$.

Compute the integral. With $u = \ln x$, $x = e^u$ and $dx = e^u\,du$, so

$$\int \sin(\ln x)\,dx = \int e^u\sin u\,du = \frac{e^u}{2}(\sin u - \cos u) + C = \frac{x}{2}\left(\sin(\ln x) - \cos(\ln x)\right) + C.$$

Therefore

$$\bar f = \frac{1}{b-a}\int_a^b \sin(\ln x)\,dx = \boxed{\frac{b\left(\sin(\ln b)-\cos(\ln b)\right) - a\left(\sin(\ln a)-\cos(\ln a)\right)}{2(b-a)}},$$

and the theorem guarantees a point $c \in [a,b]$ with $f(c) = \bar f$.

As a concrete check, on $[1,e]$ this gives

$$\bar f = \frac{1}{e-1}\int_1^e \sin(\ln x)\,dx = \frac{e(\sin 1 - \cos 1) + 1}{2(e-1)} \approx 0.5292,$$

attained at $c \approx 1.7466$.
