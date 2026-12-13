---
id: "calc1-worksheet-12-q03"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 12 Kalkulus 1 (MVT & Aplikasi Integral)"
paper_slug: "calc1-worksheet-12"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-12-q03.py"
source_files:
  - "calc_01/worksheets/worksheet_12_reg.pdf (p. 2-3)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The five sub-figures are embedded raster images with no text layer. Legible labels are y=2^x and y=3-x (b), y=sin x and y=cos x (c), y=4, x=y/4 and x=sqrt(y) (d), x=y^3-4y^2+3y and x=y^2-y (e). Labels in (a) are only partly legible, so the figures are kept as fallback crops and the bounding curves used in the solutions were read from the plotted geometry."
---

## Problem

3. Tentukan luas daerah berikut yang diarsir menggunakan integral.

a.

![Shaded lens-shaped region between a bell-shaped curve above and an upward-opening parabola below](/diagrams/calc1-worksheet-12-q03-fig1-fallback.png)

b.

![Shaded region between a descending straight line and an exponential curve, from the y-axis to their crossing](/diagrams/calc1-worksheet-12-q03-fig2-fallback.png)

c.

![Shaded region beneath two crossing wave curves, sitting on the x-axis](/diagrams/calc1-worksheet-12-q03-fig3-fallback.png)

d.

![Shaded region between a slanted line and a curve, capped by a horizontal line](/diagrams/calc1-worksheet-12-q03-fig4-fallback.png)

e.

![Shaded lens-shaped region between two sideways curves labelled x = y^3 - 4y^2 + 3y and x = y^2 - y](/diagrams/calc1-worksheet-12-q03-fig5-fallback.png)

## Hint

For each figure, identify the upper and lower bounding curves, find where they meet, and integrate the difference over the enclosed interval. When the boundary is easier to describe as $x = g(y)$, integrate with respect to $y$ instead of $x$.

## Solution

**a.** The region is bounded above by $y = \dfrac{2}{x^2+1}$ and below by $y = x^2$. The curves meet where $x^2 = \dfrac{2}{x^2+1}$, that is $x^4 + x^2 - 2 = (x^2+2)(x^2-1) = 0$, so $x = \pm 1$. Hence

$$A = \int_{-1}^{1}\left(\frac{2}{1+x^2} - x^2\right)dx = \left[2\arctan x - \frac{x^3}{3}\right]_{-1}^{1} = \boxed{\pi - \frac{2}{3}} \approx 2.475.$$

**b.** The region lies between $y = 3-x$ above and $y = 2^x$ below, from the $y$-axis to the crossing at $x = 1$, since $2^1 = 2 = 3-1$. Hence

$$A = \int_0^1 \left(3-x-2^x\right)dx = \left[3x - \frac{x^2}{2} - \frac{2^x}{\ln 2}\right]_0^1 = \boxed{\frac{5}{2} - \frac{1}{\ln 2}} \approx 1.057.$$

**c.** The two waves cross at $x = \dfrac{\pi}{4}$, where $\sin x = \cos x = \dfrac{\sqrt2}{2}$. In the first quadrant the shaded region between them and the $x$-axis is bounded above by $\sin x$ on $\left[0,\frac{\pi}{4}\right]$ and by $\cos x$ on $\left[\frac{\pi}{4},\frac{\pi}{2}\right]$. Hence

$$A = \int_0^{\pi/4}\sin x\,dx + \int_{\pi/4}^{\pi/2}\cos x\,dx = \left(1-\frac{\sqrt2}{2}\right) + \left(1-\frac{\sqrt2}{2}\right) = \boxed{2-\sqrt2} \approx 0.586.$$

**d.** Integrating with respect to $y$, the region is bounded on the left by $x = \dfrac{y}{4}$ and on the right by $x = \sqrt{y}$, for $0 \le y \le 4$. Hence

$$A = \int_0^4 \left(\sqrt{y} - \frac{y}{4}\right)dy = \left[\frac{2}{3}y^{3/2} - \frac{y^2}{8}\right]_0^4 = \frac{16}{3} - 2 = \boxed{\frac{10}{3}}.$$

**e.** Integrate with respect to $y$. The curves meet where

$$y^2 - y = y^3 - 4y^2 + 3y \quad\Longleftrightarrow\quad y^3 - 5y^2 + 4y = y(y-1)(y-4) = 0,$$

and the shaded region is the one between $y = 1$ and $y = 4$, where $y^2 - y \ge y^3 - 4y^2 + 3y$. Hence

$$A = \int_1^4 \left[(y^2-y) - (y^3-4y^2+3y)\right]dy = \int_1^4 \left(-y^3+5y^2-4y\right)dy = \left[-\frac{y^4}{4} + \frac{5y^3}{3} - 2y^2\right]_1^4 = \boxed{\frac{45}{4}}.$$
