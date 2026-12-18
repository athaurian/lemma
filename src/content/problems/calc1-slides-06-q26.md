---
id: "calc1-slides-06-q26"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 26
question_label: "Latihan"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q26.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 43)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Selesaikan integral tak tentu berikut

1. $$\int \frac{x^2+3x}{\sqrt{x+4}}\,dx$$
2. $$\int \frac{dx}{x^4\sqrt{9-x^2}}$$
3. $$\int \frac{dx}{\left(x^2+4\right)^{3/2}}$$
4. $$\int \frac{2x}{x^2+2x+26}\,dx$$
5. $$\int \frac{dx}{\sqrt{16+6x-x^2}}$$
6. $$\int \frac{dx}{\sqrt{4x-x^2}}$$
7. $$\int \frac{2x+1}{x^2+2x+2}\,dx$$

## Hint

Items 1 and 2 use the substitutions $u = \sqrt{x+4}$ and $x = 3\sin t$. Items 3, 5, and 6 use trig substitution after completing the square. Items 4 and 7 split the numerator into the derivative of the denominator plus a constant.

## Solution

**1.** Let $u = \sqrt{x+4}$, which means $x = u^2-4$ and $dx = 2u\,du$. Then

$$\int\frac{x^2+3x}{\sqrt{x+4}}\,dx = 2\int\left(u^4-5u^2+4\right)du = \boxed{\frac{2}{5}u^5-\frac{10}{3}u^3+8u+C}$$

with $u = \sqrt{x+4}$.

**2.** Let $x = 3\sin t$. Then $dx = 3\cos t\,dt$ and $\sqrt{9-x^2} = 3\cos t$, and

$$\int\frac{dx}{x^4\sqrt{9-x^2}} = \frac{1}{81}\int\csc^4 t\,dt = \frac{1}{81}\int\left(1+\cot^2 t\right)\csc^2 t\,dt = -\frac{1}{81}\left(\cot t+\frac{\cot^3 t}{3}\right)+C.$$

With $\sin t = \dfrac{x}{3}$ and $\cot t = \dfrac{\sqrt{9-x^2}}{x}$, this becomes

$$\boxed{-\frac{\left(2x^2+9\right)\sqrt{9-x^2}}{243x^3}+C}.$$

**3.** Let $x = 2\tan t$, so $dx = 2\sec^2 t\,dt$ and $\left(x^2+4\right)^{3/2} = 8\sec^3 t$. Then

$$\int\frac{dx}{\left(x^2+4\right)^{3/2}} = \frac{1}{4}\int\cos t\,dt = \frac{\sin t}{4}+C = \boxed{\frac{x}{4\sqrt{x^2+4}}+C}.$$

**4.** Write $2x = (2x+2)-2$, so

$$\int\frac{2x}{x^2+2x+26}\,dx = \int\frac{2x+2}{x^2+2x+26}\,dx - 2\int\frac{dx}{(x+1)^2+25}.$$

The first integral is $\ln\left(x^2+2x+26\right)$, the second is $\dfrac{2}{5}\tan^{-1}\dfrac{x+1}{5}$, so

$$\int\frac{2x}{x^2+2x+26}\,dx = \boxed{\ln\left(x^2+2x+26\right)-\frac{2}{5}\tan^{-1}\frac{x+1}{5}+C}.$$

**5.** Complete the square, $16+6x-x^2 = 25-(x-3)^2$, and substitute $u = x-3$,

$$\int\frac{dx}{\sqrt{16+6x-x^2}} = \int\frac{du}{\sqrt{25-u^2}} = \sin^{-1}\frac{u}{5}+C = \boxed{\sin^{-1}\frac{x-3}{5}+C}.$$

**6.** Complete the square, $4x-x^2 = 4-(x-2)^2$, so

$$\int\frac{dx}{\sqrt{4x-x^2}} = \boxed{\sin^{-1}\frac{x-2}{2}+C}.$$

**7.** Write $2x+1 = (2x+2)-1$, so

$$\int\frac{2x+1}{x^2+2x+2}\,dx = \ln\left(x^2+2x+2\right)-\int\frac{dx}{(x+1)^2+1} = \boxed{\ln\left(x^2+2x+2\right)-\tan^{-1}(x+1)+C}.$$
