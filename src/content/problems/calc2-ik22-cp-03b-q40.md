---
id: "calc2-ik22-cp-03b-q40"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 40
question_label: "B22"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q40.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk power series dari fungsi berikut.

$$f(x) = \tan x^{2}$$

## Hint

Substitute $u = x^{2}$ into the Maclaurin series of $\tan u$, whose coefficients involve the Bernoulli numbers.

## Solution

The Maclaurin series of $\tan u$ is

$$\tan u = \sum_{k=1}^{\infty} \frac{(-1)^{k-1}\,2^{2k}\,(2^{2k}-1)\,B_{2k}}{(2k)!}\,u^{2k-1}, \qquad |u| < \frac{\pi}{2},$$

where $B_{2k}$ are the Bernoulli numbers ($B_2 = \frac{1}{6}$, $B_4 = -\frac{1}{30}$, $B_6 = \frac{1}{42}$, $\ldots$).

Substituting $u = x^{2}$,

$$f(x) = \tan(x^{2}) = \sum_{k=1}^{\infty} \frac{(-1)^{k-1}\,2^{2k}\,(2^{2k}-1)\,B_{2k}}{(2k)!}\,x^{4k-2}, \qquad |x| < \sqrt{\frac{\pi}{2}}.$$

The first terms are

$$\tan(x^{2}) = x^{2} + \frac{x^{6}}{3} + \frac{2x^{10}}{15} + \frac{17x^{14}}{315} + \cdots$$
