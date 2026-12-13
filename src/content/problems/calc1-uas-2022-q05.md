---
id: "calc1-uas-2022-q05"
course: "calc1"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2022/2023)"
paper_slug: "calc1-uas-2022"
question_number: 5
question_label: "5"
points: 20
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2022-q05.py"
source_files:
  - "calc_01/exams/uas-2022/uas_2022_soal.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Didefinisikan

$$f(x) = \frac{\sin(x) + |x|\sin^2(x)\cos^2(x)}{|x|}$$

(a) (15 points) Hitunglah $\int_{-\pi}^{\pi} f(x)\,dx$. (Petunjuk: Ingatlah kembali fungsi genap dan fungsi ganjil).

(b) (5 points) Jelaskan apakah nilai integral tentu pada poin (a) menyatakan luas daerah yang dibatasi kurva fungsi $f$ dengan sumbu $x$ pada interval $(-\pi, \pi)$. Apabila tidak menyatakan luas daerah tersebut, maka apakah yang dinyatakan oleh nilai integral tentu pada poin (a)? [Petunjuk: Ingat kembali definisi integral tentu]

## Hint

Split the integrand: $\frac{\sin x}{|x|}$ is odd and $\sin^2 x\cos^2 x$ is even. The integral of the odd part over the symmetric interval is zero, and the even part can be handled with $\sin^2 x\cos^2 x = \frac{1}{4}\sin^2(2x)$. For (b), ask whether $f$ keeps the same sign throughout $(-\pi,\pi)$.

## Solution

For $x \ne 0$,

$$f(x) = \frac{\sin x}{|x|} + \frac{|x|\sin^2 x\cos^2 x}{|x|} = \frac{\sin x}{|x|} + \sin^2 x\cos^2 x.$$

The first term is odd, since $\frac{\sin(-x)}{|-x|} = -\frac{\sin x}{|x|}$, and the second term is even, since $\sin^2(-x)\cos^2(-x) = \sin^2 x\cos^2 x$.

**(a)** The integral of the odd term over the symmetric interval is zero:

$$\int_{-\pi}^{\pi} \frac{\sin x}{|x|}\,dx = 0.$$

For the even term,

$$\int_{-\pi}^{\pi} \sin^2 x\cos^2 x\,dx = 2\int_0^{\pi} \sin^2 x\cos^2 x\,dx = 2\int_0^{\pi} \frac{\sin^2(2x)}{4}\,dx = \frac{1}{2}\int_0^{\pi}\sin^2(2x)\,dx = \frac{1}{2}\cdot\frac{\pi}{2} = \frac{\pi}{4}.$$

Adding,

$$\int_{-\pi}^{\pi} f(x)\,dx = 0 + \frac{\pi}{4} = \boxed{\frac{\pi}{4}}.$$

(The value at $x = 0$ does not matter: $f$ has a jump there but stays bounded, so it is Riemann integrable.)

**(b)** No, $\frac{\pi}{4}$ is not the area bounded by the curve and the $x$-axis on $(-\pi,\pi)$. The function takes both signs on this interval: $f$ is negative on $(-\pi, 0)$, for example $f(-\pi/2) = -2/\pi$, and positive on $(0,\pi)$, for example $f(\pi/2) = 2/\pi$.

By the definition of the definite integral as the limit of Riemann sums $\sum f(x_i)\Delta x_i$, the negative contributions from $(-\pi,0)$ are added with a minus sign and cancel part of the positive contributions from $(0,\pi)$. The value $\pi/4$ is therefore the net signed area between the curve and the $x$-axis. It equals the area above the axis minus the area below it. The geometric area is

$$\int_{-\pi}^{\pi}|f(x)|\,dx \approx 3.7039,$$

which is much larger than $\pi/4 \approx 0.7854$.
