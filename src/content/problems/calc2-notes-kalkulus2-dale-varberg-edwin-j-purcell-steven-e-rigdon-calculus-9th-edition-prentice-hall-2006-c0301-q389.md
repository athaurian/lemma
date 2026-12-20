---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q389"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q389.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = \int_0^x te^{-t}\,dt$

## Hint

Differentiate with the Fundamental Theorem of Calculus, then study the sign of $f'$ and $f''$.

## Solution

The integrand $te^{-t}$ is continuous everywhere, so the domain is $\mathbb{R}$.

By the Fundamental Theorem of Calculus,
$$f'(x) = xe^{-x}.$$
Since $e^{-x} > 0$, the sign of $f'$ is the sign of $x$. Hence $f$ is decreasing on $(-\infty, 0)$ and increasing on $(0, \infty)$, with a minimum
$$f(0) = \int_0^0 te^{-t}\,dt = 0.$$

Differentiating again,
$$f''(x) = e^{-x} - xe^{-x} = (1 - x)e^{-x}.$$
This is positive for $x < 1$ and negative for $x > 1$, so $f$ is concave upward on $(-\infty, 1)$ and concave downward on $(1, \infty)$. The concavity changes at $x = 1$, giving the point of inflection
$$f(1) = \int_0^1 te^{-t}\,dt = 1 - \frac{2}{e}.$$

Sketch: the curve comes down from $+\infty$ on the left, bottoms out at the origin, then rises toward the horizontal asymptote $y = 1$ on the right, bending upward until $x = 1$ and downward afterward.

$$\boxed{\text{Domain } \mathbb{R}, \quad \text{min } f(0) = 0, \quad \text{inflection } \left(1, 1 - \frac{2}{e}\right), \quad \text{dec. } (-\infty,0), \text{ inc. } (0,\infty), \quad \text{concave up } (-\infty,1), \text{ down } (1,\infty)}$$

