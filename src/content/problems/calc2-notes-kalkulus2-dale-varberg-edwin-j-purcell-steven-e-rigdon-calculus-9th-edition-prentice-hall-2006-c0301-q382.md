---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q382"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q382.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = \ln(x^2 + 1)$

## Hint

The argument $x^2 + 1$ is always positive. Use the chain rule, then study the signs of $f'$ and $f''$.

## Solution

Since $x^2 + 1 > 0$ for every real $x$, the domain is $\mathbb{R}$.

First derivative:
$$f'(x) = \frac{2x}{x^2 + 1}.$$
The denominator is positive, so the sign of $f'$ is the sign of $2x$. Hence $f$ is decreasing on $(-\infty, 0)$ and increasing on $(0, \infty)$, with a minimum
$$f(0) = \ln 1 = 0.$$

Second derivative, by the quotient rule:
$$f''(x) = \frac{2(x^2 + 1) - 2x \cdot 2x}{(x^2 + 1)^2} = \frac{2(1 - x^2)}{(x^2 + 1)^2}.$$
The sign of $f''$ is the sign of $1 - x^2$, so $f$ is concave upward on $(-1, 1)$ and concave downward on $(-\infty, -1)$ and on $(1, \infty)$. The concavity changes at $x = \pm 1$, giving points of inflection
$$(\pm 1, \ln 2).$$

Sketch: an even curve, symmetric about the y-axis, decreasing from $+\infty$ on the left to the minimum $(0,0)$, then increasing to $+\infty$ on the right. It bends downward far from the origin and upward near it.

$$\boxed{\text{Domain } \mathbb{R}, \quad \text{min } f(0) = 0, \quad \text{inflections } (\pm 1, \ln 2), \quad \text{dec. on } (-\infty,0), \text{ inc. on } (0,\infty), \quad \text{concave up } (-1,1), \text{ down } |x|>1}$$

