---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q387"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q387.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = e^x - e^{-x}$

## Hint

The derivative is the sum $e^x + e^{-x}$, which is always positive. The second derivative is $e^x - e^{-x}$.

## Solution

The domain is $\mathbb{R}$.

First derivative:
$$f'(x) = e^x + e^{-x}.$$
Both terms are positive, so $f'(x) > 0$ and $f$ is increasing on $(-\infty, \infty)$.

Second derivative:
$$f''(x) = e^x - e^{-x}.$$
This is negative when $x < 0$ and positive when $x > 0$, so $f$ is concave downward on $(-\infty, 0)$ and concave upward on $(0, \infty)$. The concavity changes at $x = 0$, giving the point of inflection
$$(0, 0).$$

There are no critical points, so there are no extreme values.

Sketch: the curve passes through the origin with an inflection there, approaching $0$ from below on the left, and rising to $+\infty$ on the right, first bending downward and then upward.

$$\boxed{\text{Domain } \mathbb{R}, \quad \text{increasing on } \mathbb{R}, \quad \text{inflection } (0,0), \quad \text{concave down } (-\infty,0), \text{ up } (0,\infty), \quad \text{no extrema}}$$

