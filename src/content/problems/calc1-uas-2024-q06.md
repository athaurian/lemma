---
id: "calc1-uas-2024-q06"
course: "calc1"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2024/2025)"
paper_slug: "calc1-uas-2024"
question_number: 6
question_label: "6"
points: 18
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2024-q06.py"
source_files:
  - "calc_01/exams/uas-2024/uas_2024_soal.pdf (p. 11)"
rubric_files: []
has_diagram: false
---

## Problem

Sebuah benda pejal mempunyai alas berupa bidang yang dibatasi oleh kurva $y = \frac{1}{x+1}$, sumbu-$x$ dan sumbu-$y$ pada interval $[0, \infty)$. Misalkan penampang melintang (cross-section) yang tegak lurus terhadap sumbu-$x$ berbentuk persegi. Hitunglah volume benda pejal tersebut.

## Hint

Each square cross-section has side equal to the height of the base region at $x$, namely $\frac{1}{x+1}$. The volume is the integral of the squared side length over the base, an improper integral.

## Solution

The base region lies under $y = \frac{1}{x+1}$ for $x \in [0, \infty)$. A cross-section perpendicular to the $x$-axis at position $x$ is a square whose side equals the height of the base, $s(x) = \frac{1}{x+1}$. Its area is

$$A(x) = s(x)^2 = \frac{1}{(x+1)^2}.$$

The volume is the improper integral

$$V = \int_0^{\infty} \frac{1}{(x+1)^2}\,dx = \lim_{b\to\infty}\int_0^b \frac{dx}{(x+1)^2}.$$

With $u = x+1$,

$$\int_0^b \frac{dx}{(x+1)^2} = \left[-\frac{1}{x+1}\right]_0^b = 1 - \frac{1}{b+1}.$$

Taking the limit,

$$V = \lim_{b\to\infty}\left(1 - \frac{1}{b+1}\right) = 1.$$

The volume of the solid is $\boxed{1}$ cubic unit.
