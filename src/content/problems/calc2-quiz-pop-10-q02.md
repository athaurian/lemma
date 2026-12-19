---
id: "calc2-quiz-pop-10-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 10 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-10"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-10-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 10.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Genap 2022/2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
  - "In part b the integrand is negative on the interior of S, so the signed double integral is -7/3 and the enclosed volume is 7/3."
---

## Problem

Untuk soal nomor 2 mahasiswa yang memiliki NPM dengan digit ke-9 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-9 genap mengerjakan bagian b.

Sketsakanlah secara manual himpunan $S$ dan hitunglah volume benda padat yang berada diantara himpunan tersebut dengan kurva $f(x,y)$ yang didefinisikan di bawah ini :

**(a)** $f(x,y) = \dfrac{2y}{(x-1)^{2}}$

$S$ adalah titik - titik yang berada pada bidang-$xy$ yang dibatasi oleh garis $x = 2$, $x = 3$, $y = 0$, dan kurva $y = x^{2} - 2x + 1$.

**(b)** $f(x,y) = \dfrac{3y^{2}}{(x-1)(x-5)^{3}}$

$S$ adalah titik - titik yang berada pada bidang-$xy$ yang dibatasi oleh garis $x = 2$, $x = 3$, $y = 0$, dan kurva $y = -x^{2} + 6x - 5$.

## Hint

In both parts the curve is the upper boundary of $S$ over $2 \le x \le 3$, so the solid's signed volume is $\int_{2}^{3}\int_{0}^{y_{\text{top}}(x)} f(x,y)\,dy\,dx$. Integrate in $y$ first: the denominator then cancels against the power of $y_{\text{top}}$.

## Solution

In both parts $S = \{(x,y) : 2 \le x \le 3,\ 0 \le y \le y_{\text{top}}(x)\}$, where $y_{\text{top}}$ is the given curve, which is positive on $[2,3]$. Sketch: the region under that parabola, between the vertical lines $x = 2$ and $x = 3$, above the $x$-axis.

**Part (a).** Here $y_{\text{top}} = x^{2}-2x+1 = (x-1)^{2}$, which rises from $1$ at $x=2$ to $4$ at $x=3$, and

$$\int_{0}^{(x-1)^{2}} \frac{2y}{(x-1)^{2}}\,dy = \left[\frac{y^{2}}{(x-1)^{2}}\right]_{0}^{(x-1)^{2}} = (x-1)^{2}.$$

Therefore

$$V_a = \int_{2}^{3} (x-1)^{2}\,dx = \left[\frac{(x-1)^{3}}{3}\right]_{2}^{3} = \frac{8-1}{3} = \frac{7}{3}.$$

**Part (b).** Here $y_{\text{top}} = -x^{2}+6x-5 = -(x-1)(x-5)$, which rises from $3$ at $x=2$ to $4$ at $x=3$, and

$$\int_{0}^{-(x-1)(x-5)} \frac{3y^{2}}{(x-1)(x-5)^{3}}\,dy = \left[\frac{y^{3}}{(x-1)(x-5)^{3}}\right]_{0}^{-(x-1)(x-5)} = \frac{-(x-1)^{3}(x-5)^{3}}{(x-1)(x-5)^{3}} = -(x-1)^{2}.$$

Therefore

$$V_b = \int_{2}^{3} -(x-1)^{2}\,dx = -\frac{7}{3}.$$

On the interior of $S$ the integrand is negative, so $-\frac{7}{3}$ is the signed integral: the solid lies below the $xy$-plane, and its volume is $\left|-\frac{7}{3}\right| = \frac{7}{3}$.