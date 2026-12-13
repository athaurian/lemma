---
id: "calc1-uas-2023-q01"
course: "calc1"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2023/2024)"
paper_slug: "calc1-uas-2023"
question_number: 1
question_label: "1a-b"
points: 25
language: "id"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2023-q01.py"
source_files:
  - "calc_01/exams/uas-2023/uas_2023_soal.pdf (p. 3)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Figure reconstructed from the source plot geometry and checked numerically against the cropped source figure instead of by eye."
---

## Problem

Area $K$ dibatasi oleh kurva-kurva berikut.

$$f(x) = (x+1)e^{-x}; \quad g(x) = x^4 - 2x^2; \quad x = 0; \quad x = 1$$

(a) (10 poin) Tentukan luas area $K$.

(b) (15 poin) Tentukan volume benda hasil putaran area $K$ mengelilingi sumbu $y$ menggunakan metode Shell.

![Plot of f(x) = (x+1)e^(-x) and g(x) = x^4 - 2x^2 with the region K between them on [0,1] shaded](/diagrams/calc1-uas-2023-q01-fig1.svg)

## Hint

The area between two curves is $\int_a^b (\text{upper} - \text{lower})\,dx$. For part (b), the shell method around the $y$-axis uses vertical slices, where each shell at position $x$ has radius $x$ and height $f(x)-g(x)$.

## Solution

**Part (a).** On $[0,1]$ we have $f(x) = (x+1)e^{-x} > 0$ while $g(x) = x^2(x^2-2) < 0$, so $f$ is the upper curve and $g$ is the lower curve:

$$\text{Luas } K = \int_0^1 \bigl(f(x) - g(x)\bigr)\,dx.$$

For the first term, integrate by parts with $u = x+1$ and $dv = e^{-x}\,dx$:

$$\int (x+1)e^{-x}\,dx = -(x+1)e^{-x} + \int e^{-x}\,dx = -(x+2)e^{-x} + C,$$

so

$$\int_0^1 (x+1)e^{-x}\,dx = \left[-(x+2)e^{-x}\right]_0^1 = -\frac{3}{e} + 2 = 2 - \frac{3}{e}.$$

For the second term,

$$\int_0^1 (x^4 - 2x^2)\,dx = \left[\frac{x^5}{5} - \frac{2x^3}{3}\right]_0^1 = \frac{1}{5} - \frac{2}{3} = -\frac{7}{15}.$$

Adding the two terms,

$$\text{Luas } K = 2 - \frac{3}{e} + \frac{7}{15} = \boxed{\frac{37}{15} - \frac{3}{e}} \approx 1.363.$$

**Part (b).** A shell at distance $x$ from the $y$-axis has radius $x$, height $f(x)-g(x)$, and thickness $dx$, so

$$V = 2\pi \int_0^1 x\bigl(f(x) - g(x)\bigr)\,dx.$$

For the exponential term, integrating by parts twice,

$$\int x(x+1)e^{-x}\,dx = -(x^2+3x+3)e^{-x} + C,$$

so

$$\int_0^1 x(x+1)e^{-x}\,dx = \left[-(x^2+3x+3)e^{-x}\right]_0^1 = -\frac{7}{e} + 3 = 3 - \frac{7}{e}.$$

For the polynomial term,

$$\int_0^1 x(x^4 - 2x^2)\,dx = \int_0^1 (x^5 - 2x^3)\,dx = \frac{1}{6} - \frac{1}{2} = -\frac{1}{3}.$$

Combining,

$$V = 2\pi\left(3 - \frac{7}{e} + \frac{1}{3}\right) = \boxed{2\pi\left(\frac{10}{3} - \frac{7}{e}\right)} \approx 4.763.$$
