---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q386"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q386.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = e^{-(x-2)^2}$

## Hint

The curve is the one in the previous style shifted to $x = 2$. Use the chain rule and study the signs.

## Solution

The domain is $\mathbb{R}$.

First derivative:
$$f'(x) = -2(x - 2)e^{-(x-2)^2}.$$
Since the exponential factor is positive, the sign of $f'$ is the sign of $-2(x - 2)$. Thus $f$ is increasing on $(-\infty, 2)$ and decreasing on $(2, \infty)$, with a maximum
$$f(2) = e^0 = 1.$$

Second derivative:
$$f''(x) = \left(4(x - 2)^2 - 2\right)e^{-(x-2)^2} = 2\left(2(x - 2)^2 - 1\right)e^{-(x-2)^2}.$$
The sign is the sign of $2(x - 2)^2 - 1$. Hence $f$ is concave upward for $|x - 2| > \frac{1}{\sqrt{2}}$ and concave downward for $|x - 2| < \frac{1}{\sqrt{2}}$. The concavity changes at $x = 2 \pm \frac{1}{\sqrt{2}}$, giving points of inflection
$$\left(2 \pm \frac{1}{\sqrt{2}}, e^{-1/2}\right).$$

Sketch: a bell-shaped curve centered at $x = 2$ with peak $(2,1)$, approaching the x-axis on both sides.

$$\boxed{\text{Domain } \mathbb{R}, \quad \text{max } f(2) = 1, \quad \text{inflections } \left(2 \pm \tfrac{1}{\sqrt{2}}, e^{-1/2}\right), \quad \text{inc. } (-\infty,2), \text{ dec. } (2,\infty), \quad \text{concave up } |x-2| > \tfrac{1}{\sqrt{2}}, \text{ down } |x-2| < \tfrac{1}{\sqrt{2}}}$$

