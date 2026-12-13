---
id: "calc1-uas-2022-q02"
course: "calc1"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2022/2023)"
paper_slug: "calc1-uas-2022"
question_number: 2
question_label: "2"
points: 20
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2022-q02.py"
source_files:
  - "calc_01/exams/uas-2022/uas_2022_soal.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Didefinisikan

$$f(x) = xe^x$$

Misalkan $R$ adalah daerah yang berada di antara kurva $f$, $x = 0$, $x = 1$, dan sumbu $x$. Tentukanlah volume benda yang dibentuk dari pemutaran daerah $R$ mengelilingi garis $y = -2$.

## Hint

Use washers about the horizontal line $y = -2$. A point $(x,y)$ of $R$ lies at distance $y+2$ from the axis, so the outer radius is $xe^x+2$ and the inner radius is $2$. Expand the square, then integrate $x^2e^{2x}$ by parts.

## Solution

On $[0,1]$, $f(x) = xe^x \ge 0$, so $R$ is the set of points with $0 \le x \le 1$ and $0 \le y \le xe^x$.

Rotating $R$ about the line $y = -2$, a vertical slice at position $x$ sweeps an annulus (washer) whose outer radius is the distance from $y = -2$ to the curve, $R_{\text{out}}(x) = xe^x + 2$, and whose inner radius is the distance from $y = -2$ to the $x$-axis, $r_{\text{in}}(x) = 2$. Hence

$$V = \pi\int_0^1 \left[(xe^x+2)^2 - 2^2\right]dx = \pi\int_0^1 \left(x^2e^{2x} + 4xe^x\right)dx.$$

For the first term, two integrations by parts give

$$\int x^2e^{2x}\,dx = e^{2x}\left(\frac{x^2}{2} - \frac{x}{2} + \frac{1}{4}\right),$$

so

$$\int_0^1 x^2e^{2x}\,dx = \left[e^{2x}\left(\frac{x^2}{2} - \frac{x}{2} + \frac{1}{4}\right)\right]_0^1 = \frac{e^2}{4} - \frac{1}{4}.$$

For the second term,

$$\int_0^1 4xe^x\,dx = 4\left[xe^x - e^x\right]_0^1 = 4(0 - (-1)) = 4.$$

Adding,

$$V = \pi\left(\frac{e^2-1}{4} + 4\right) = \boxed{\frac{\pi(e^2+15)}{4} \approx 17.584}.$$
