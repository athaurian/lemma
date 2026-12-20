---
id: "calc2-npc-lp-05-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 22
question_label: "B2"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk atau representasi deret pangkat dari fungsi berikut.

$$f(x) = \frac{2-\csc(x)+2x}{2\csc(x)+2x\csc(x)}$$

## Hint

Factor $\csc(x)\,(2+2x)$ out of the denominator, then split the fraction into two simpler pieces.

## Solution

The denominator is $2\csc(x) + 2x\csc(x) = \csc(x)(2+2x)$, so

$$f(x) = \frac{(2+2x) - \csc(x)}{\csc(x)(2+2x)} = \frac{1}{\csc(x)} - \frac{1}{2+2x} = \sin x - \frac{1}{2(1+x)}.$$

Now

$$\sin x = \sum_{n=0}^{\infty} \frac{(-1)^{n} x^{2n+1}}{(2n+1)!}, \qquad \frac{1}{1+x} = \sum_{n=0}^{\infty} (-1)^{n} x^{n} \quad (|x| < 1).$$

Therefore

$$f(x) = \sum_{n=0}^{\infty} \frac{(-1)^{n} x^{2n+1}}{(2n+1)!} - \frac{1}{2}\sum_{n=0}^{\infty} (-1)^{n} x^{n} = -\frac{1}{2} + \frac{3}{2}x - \frac{1}{2}x^{2} + \frac{1}{3}x^{3} - \frac{1}{2}x^{4} + \frac{61}{120}x^{5} - \cdots$$

valid for $|x| < 1$, away from the points where $\csc(x)$ is undefined.
