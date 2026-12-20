---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q388"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q388.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = \int_0^x e^{-t^2}\,dt$

## Hint

Differentiate with the Fundamental Theorem of Calculus, then differentiate again.

## Solution

The integrand $e^{-t^2}$ is continuous everywhere, so the domain is $\mathbb{R}$.

By the Fundamental Theorem of Calculus,
$$f'(x) = e^{-x^2}.$$
This is positive for every $x$, so $f$ is increasing on $(-\infty, \infty)$.

Differentiating again,
$$f''(x) = -2xe^{-x^2}.$$
This is positive for $x < 0$ and negative for $x > 0$, so $f$ is concave upward on $(-\infty, 0)$ and concave downward on $(0, \infty)$. The concavity changes at $x = 0$, giving the point of inflection
$$(0, 0).$$

There are no critical points, so there are no extreme values. As $x \to \pm\infty$ the function approaches the horizontal asymptotes $\pm\frac{\sqrt{\pi}}{2}$.

Sketch: an increasing sigmoid-like curve through the origin, bending upward on the left and downward on the right, squeezed between $-\frac{\sqrt{\pi}}{2}$ and $\frac{\sqrt{\pi}}{2}$.

$$\boxed{\text{Domain } \mathbb{R}, \quad \text{increasing on } \mathbb{R}, \quad \text{inflection } (0,0), \quad \text{concave up } (-\infty,0), \text{ down } (0,\infty), \quad \text{no extrema}}$$

