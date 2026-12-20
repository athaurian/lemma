---
id: "calc2-npc-lp-05-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 21
question_label: "B1"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk atau representasi deret pangkat dari fungsi berikut.

$$f(x) = \frac{e^{-2x}+\sec(x)}{e^{-2x}\sec(x)}$$

## Hint

Split the fraction using $\frac{a+b}{ab} = \frac{1}{b} + \frac{1}{a}$. The result is a sum of two functions whose Maclaurin series are standard.

## Solution

$$\frac{e^{-2x}+\sec(x)}{e^{-2x}\sec(x)} = \frac{1}{\sec(x)} + \frac{1}{e^{-2x}} = \cos x + e^{2x}.$$

Use the standard Maclaurin series

$$\cos x = \sum_{n=0}^{\infty} \frac{(-1)^{n} x^{2n}}{(2n)!}, \qquad e^{2x} = \sum_{n=0}^{\infty} \frac{2^{n} x^{n}}{n!},$$

both valid for every real $x$. Hence

$$f(x) = \sum_{n=0}^{\infty} \frac{2^{n} x^{n}}{n!} + \sum_{n=0}^{\infty} \frac{(-1)^{n} x^{2n}}{(2n)!} = 2 + 2x + \frac{3}{2}x^{2} + \frac{4}{3}x^{3} + \frac{17}{24}x^{4} + \cdots$$

The coefficient of $x^{n}$ is $\frac{2^n}{n!} + \frac{(-1)^{n/2}}{n!}$ when $n$ is even, and $\frac{2^n}{n!}$ when $n$ is odd.
