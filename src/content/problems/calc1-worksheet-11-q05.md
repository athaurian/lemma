---
id: "calc1-worksheet-11-q05"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 11: Integral Tentu"
paper_slug: "calc1-worksheet-11"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-11-q05.py"
source_files:
  - "calc_01/worksheets/worksheet_11_reg.pdf (pp. 5-8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Recovered on 2026-12-17 from 300 dpi render crops of the embedded equation images on pages 5 to 8. Each part was checked against its pixel mask, and hosted math-OCR agreed with the final reading."
---

## Problem

5. Tentukan integral tentu berikut menggunakan metode-metode yang sudah Anda pelajari sejauh ini (tidak menggunakan definisi integral Riemann).

a. $\int_0^1 x\sqrt{1-x^2}\,dx$

b. $\int_0^{3/4} \frac{\sin\sqrt{1-x}}{\sqrt{1-x}}\,dx$

c. $\int_0^1 t\,3^{t^2}\,dt$

d. $\int_0^1 xe^{-2x}\,dx$

e. $\int_1^e \ln 2x\,dx$

f. $\int_{\pi/4}^{\pi/2} \sin^2 2x \cos^3 2x\,dx$

g. $\int_0^{\sqrt{2}} \frac{x^2}{\sqrt{4-x^2}}\,dx$

h. $\int_1^4 \frac{\sqrt{x^2+4x-5}}{x+2}\,dx$

i. $\int_{-1}^{2} \frac{5x}{x^2-x-6}\,dx$

## Hint

Look for a substitution whose derivative already occurs in the integrand. For trigonometric powers, let $u$ be the sine and rewrite the remaining even power of cosine as $1-\sin^2$. For a quadratic under a root, complete the square or use a sine substitution. For a rational integrand, factor the denominator and split it into partial fractions.

## Solution

**a.** Let $u = 1-x^2$. Then $du = -2x\,dx$. When $x = 0$, $u = 1$, and when $x = 1$, $u = 0$:

$$\int_0^1 x\sqrt{1-x^2}\,dx = -\frac{1}{2}\int_1^0 \sqrt{u}\,du = \frac{1}{2}\int_0^1 u^{1/2}\,du = \frac{1}{2}\cdot\frac{2}{3} = \boxed{\frac{1}{3}}.$$

**b.** Let $u = \sqrt{1-x}$. Then $u^2 = 1-x$ and $dx = -2u\,du$. When $x = 0$, $u = 1$, and when $x = \frac{3}{4}$, $u = \frac{1}{2}$:

$$\int_0^{3/4} \frac{\sin\sqrt{1-x}}{\sqrt{1-x}}\,dx = \int_1^{1/2} \frac{\sin u}{u}(-2u\,du) = 2\int_{1/2}^{1}\sin u\,du = \boxed{2\left(\cos\frac{1}{2} - \cos 1\right)} \approx 0.675.$$

**c.** Let $u = t^2$. Then $du = 2t\,dt$:

$$\int_0^1 t\,3^{t^2}\,dt = \frac{1}{2}\int_0^1 3^u\,du = \frac{1}{2}\cdot\frac{3^u}{\ln 3}\Big|_0^1 = \frac{1}{2}\cdot\frac{3-1}{\ln 3} = \boxed{\frac{1}{\ln 3}} \approx 0.910.$$

**d.** Integrate by parts with $u = x$ and $dv = e^{-2x}dx$. Then $du = dx$ and $v = -\frac{1}{2}e^{-2x}$:

$$\int xe^{-2x}\,dx = -\frac{x}{2}e^{-2x} + \frac{1}{2}\int e^{-2x}\,dx = -\frac{x}{2}e^{-2x} - \frac{1}{4}e^{-2x}.$$

Evaluating from $0$ to $1$:

$$\int_0^1 xe^{-2x}\,dx = \left(-\frac{1}{2}e^{-2} - \frac{1}{4}e^{-2}\right) - \left(0 - \frac{1}{4}\right) = \boxed{\frac{1}{4} - \frac{3}{4e^2}} \approx 0.149.$$

**e.** Integrate by parts with $u = \ln 2x$ and $dv = dx$. Then $du = \frac{1}{x}dx$ and $v = x$:

$$\int \ln 2x\,dx = x\ln 2x - \int x\cdot\frac{1}{x}\,dx = x\ln 2x - x.$$

Evaluating from $1$ to $e$:

$$\int_1^e \ln 2x\,dx = (e\ln 2e - e) - (\ln 2 - 1) = (e-1)\ln 2 + 1 \approx 2.194.$$

The boxed form follows from $e\ln 2e = e(\ln 2 + 1)$.

**f.** Let $u = \sin 2x$. Then $du = 2\cos 2x\,dx$ and $\cos^2 2x = 1-u^2$. When $x = \frac{\pi}{4}$, $u = 1$, and when $x = \frac{\pi}{2}$, $u = 0$:

$$\int_{\pi/4}^{\pi/2} \sin^2 2x \cos^3 2x\,dx = \frac{1}{2}\int_1^0 u^2(1-u^2)\,du = -\frac{1}{2}\int_0^1 (u^2 - u^4)\,du = -\frac{1}{2}\left(\frac{1}{3}-\frac{1}{5}\right) = \boxed{-\frac{1}{15}}.$$

**g.** Let $x = 2\sin\theta$. Then $dx = 2\cos\theta\,d\theta$ and $\sqrt{4-x^2} = 2\cos\theta$. When $x = 0$, $\theta = 0$, and when $x = \sqrt{2}$, $\theta = \frac{\pi}{4}$:

$$\int_0^{\sqrt{2}} \frac{x^2}{\sqrt{4-x^2}}\,dx = \int_0^{\pi/4} 4\sin^2\theta\,d\theta = 4\left[\frac{\theta}{2} - \frac{\sin 2\theta}{4}\right]_0^{\pi/4} = 4\left(\frac{\pi}{8}-\frac{1}{4}\right) = \boxed{\frac{\pi}{2} - 1}.$$

**h.** Complete the square: $x^2+4x-5 = (x+2)^2 - 9$. Let $u = x+2$. Then $du = dx$ and the limits move from $[1,4]$ to $[3,6]$:

$$\int_1^4 \frac{\sqrt{x^2+4x-5}}{x+2}\,dx = \int_3^6 \frac{\sqrt{u^2-9}}{u}\,du.$$

Let $u = 3\sec\theta$. Then $du = 3\sec\theta\tan\theta\,d\theta$ and $\sqrt{u^2-9} = 3\tan\theta$. When $u = 3$, $\theta = 0$, and when $u = 6$, $\theta = \frac{\pi}{3}$:

$$\int_3^6 \frac{\sqrt{u^2-9}}{u}\,du = \int_0^{\pi/3} 3\tan^2\theta\,d\theta = 3\left[\tan\theta - \theta\right]_0^{\pi/3} = \boxed{3\sqrt{3} - \pi} \approx 2.055.$$

**i.** Factor $x^2-x-6 = (x-3)(x+2)$ and split:

$$\frac{5x}{(x-3)(x+2)} = \frac{A}{x-3} + \frac{B}{x+2}.$$

Multiply by $(x-3)(x+2)$: $5x = A(x+2) + B(x-3)$. At $x = 3$ this reads $15 = 5A$, which means $A = 3$. At $x = -2$ it reads $-10 = -5B$, which means $B = 2$. Both poles lie outside $[-1,2]$, so the integral is ordinary:

$$\int_{-1}^{2} \frac{5x}{x^2-x-6}\,dx = \left[3\ln|x-3| + 2\ln|x+2|\right]_{-1}^{2} = (3\ln 1 + 2\ln 4) - (3\ln 4 + 2\ln 1) = \boxed{-2\ln 2} \approx -1.386.$$
