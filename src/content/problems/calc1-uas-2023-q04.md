---
id: "calc1-uas-2023-q04"
course: "calc1"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2023/2024)"
paper_slug: "calc1-uas-2023"
question_number: 4
question_label: "4"
points: 15
language: "id"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2023-q04.py"
source_files:
  - "calc_01/exams/uas-2023/uas_2023_soal.pdf (p. 8)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Figure reconstructed from the polar equation and checked numerically against the cropped source figure instead of by eye."
---

## Problem

Tentukanlah luas daerah yang dibatasi oleh kurva yang diberikan oleh persamaan polar

$$r = 2\cos(2\theta); \quad \frac{\pi}{4} \le \theta \le \frac{3\pi}{4}$$

(perhatikan gambar di bawah).

![Polar plot of r = 2cos(2θ) with the petal traced for π/4 ≤ θ ≤ 3π/4](/diagrams/calc1-uas-2023-q04-fig1.svg)

## Hint

The area swept by a polar curve is $\frac{1}{2}\int_\alpha^\beta r^2\,d\theta$. Use the identity $\cos^2(2\theta) = \frac{1+\cos(4\theta)}{2}$ to integrate.

## Solution

The area of a region bounded by a polar curve between $\theta = \alpha$ and $\theta = \beta$ is

$$A = \frac{1}{2}\int_\alpha^\beta r^2\,d\theta.$$

With $r = 2\cos(2\theta)$,

$$A = \frac{1}{2}\int_{\pi/4}^{3\pi/4} 4\cos^2(2\theta)\,d\theta = 2\int_{\pi/4}^{3\pi/4} \cos^2(2\theta)\,d\theta.$$

Use $\cos^2(2\theta) = \frac{1+\cos(4\theta)}{2}$:

$$A = \int_{\pi/4}^{3\pi/4} \bigl(1+\cos(4\theta)\bigr)\,d\theta = \left[\theta + \frac{\sin(4\theta)}{4}\right]_{\pi/4}^{3\pi/4}.$$

At the endpoints $\sin(4\theta) = \sin(\pi) = 0$ and $\sin(3\pi) = 0$, so

$$A = \frac{3\pi}{4} - \frac{\pi}{4} = \boxed{\frac{\pi}{2}}.$$

On this interval $r \le 0$, and the curve traces the petal below the $x$-axis. The area formula uses $r^2$, so the sign of $r$ does not change the result.
