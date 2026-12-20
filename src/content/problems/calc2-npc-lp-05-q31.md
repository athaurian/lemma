---
id: "calc2-npc-lp-05-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 31
question_label: "B11"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk deret Maclaurin untuk fungsi $f(x)$ yang diberikan sampai tingkat ke-5 (orde ke-5, i.e. $5^{\mathrm{th}}$ term).

$$f(x) = \cos^{2}(x) + \sin(2x)$$

## Hint

Use $\cos^{2}x = \frac{1+\cos 2x}{2}$ to reduce everything to functions of $2x$, then use the standard series of $\cos u$ and $\sin u$.

## Solution

$$\cos^{2} x = \frac{1+\cos 2x}{2},$$

and

$$\cos u = \sum_{n=0}^{\infty} \frac{(-1)^{n} u^{2n}}{(2n)!}, \qquad \sin u = \sum_{n=0}^{\infty} \frac{(-1)^{n} u^{2n+1}}{(2n+1)!}.$$

With $u = 2x$, up to the $x^{5}$ term:

$$\cos(2x) \approx 1 - \frac{(2x)^{2}}{2!} + \frac{(2x)^{4}}{4!} = 1 - 2x^{2} + \frac{2}{3}x^{4},$$

$$\sin(2x) \approx 2x - \frac{(2x)^{3}}{3!} + \frac{(2x)^{5}}{5!} = 2x - \frac{4}{3}x^{3} + \frac{4}{15}x^{5}.$$

Therefore

$$f(x) = \frac{1}{2} + \frac{1}{2}\left( 1 - 2x^{2} + \frac{2}{3}x^{4} \right) + \left( 2x - \frac{4}{3}x^{3} + \frac{4}{15}x^{5} \right) + \cdots$$

$$f(x) = 1 + 2x - x^{2} - \frac{4}{3}x^{3} + \frac{1}{3}x^{4} + \frac{4}{15}x^{5} + \cdots$$
