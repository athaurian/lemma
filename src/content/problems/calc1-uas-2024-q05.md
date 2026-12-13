---
id: "calc1-uas-2024-q05"
course: "calc1"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2024/2025)"
paper_slug: "calc1-uas-2024"
question_number: 5
question_label: "5"
points: 17
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2024-q05.py"
source_files:
  - "calc_01/exams/uas-2024/uas_2024_soal.pdf (p. 9)"
rubric_files: []
has_diagram: true
---

## Problem

Diketahui daerah yang diarsir (seperti yang diperlihatkan pada grafik di bawah ini) dibatasi oleh kurva $f(x) = x \sin (2x)$ dan sumbu-$x$. Sebuah benda pejal didapatkan dengan memutarkan daerah tersebut terhadap sumbu-$y$. Hitung volume dari benda pejal tersebut dengan metode kulit silinder (method of cylindrical shells).

![Graph of f(x) = x sin 2x with the region between the curve and the x-axis on [0, pi/2] shaded](/diagrams/calc1-uas-2024-q05-fig1.svg)

## Hint

With cylindrical shells about the $y$-axis, each shell at position $x$ has radius $x$ and height $f(x)$, so $V = \int 2\pi x\, f(x)\, dx$ over the shaded interval. The shaded region is the first arch, $0 \le x \le \frac{\pi}{2}$. Integration by parts twice evaluates $\int x^2 \sin(2x)\,dx$.

## Solution

The shaded region lies between $x = 0$ and the first positive zero of $f$, at $x = \frac{\pi}{2}$, where $f(x) \ge 0$. Rotating it about the $y$-axis, each shell has radius $x$ and height $f(x) = x\sin(2x)$, so its volume element is $2\pi x f(x)\,dx$:

$$V = \int_0^{\pi/2} 2\pi x \cdot x\sin(2x)\,dx = 2\pi \int_0^{\pi/2} x^2 \sin(2x)\,dx.$$

Compute $I = \int x^2\sin(2x)\,dx$ by parts with $u = x^2$, $dv = \sin(2x)\,dx$:

$$I = -\frac{x^2\cos(2x)}{2} + \int x\cos(2x)\,dx.$$

Another integration by parts, applied to $\int x\cos(2x)\,dx$, produces

$$\int x\cos(2x)\,dx = \frac{x\sin(2x)}{2} + \frac{\cos(2x)}{4}.$$

So

$$I = \left[-\frac{x^2\cos(2x)}{2} + \frac{x\sin(2x)}{2} + \frac{\cos(2x)}{4}\right].$$

Evaluating from $0$ to $\frac{\pi}{2}$:

$$I = \left(\frac{\pi^2}{8} + 0 - \frac{1}{4}\right) - \left(0 + 0 + \frac{1}{4}\right) = \frac{\pi^2}{8} - \frac{1}{2}.$$

The volume is

$$V = 2\pi\left(\frac{\pi^2}{8} - \frac{1}{2}\right) = \boxed{\frac{\pi^3}{4} - \pi} \approx 4.610.$$
