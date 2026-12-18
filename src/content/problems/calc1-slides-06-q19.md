---
id: "calc1-slides-06-q19"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 19
question_label: "Latihan"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q19.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 32)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Selesaikan integral tak tentu berikut

1. $$\int \sin^4 6x\,dx$$
2. $$\int \sin^4\frac{w}{2}\cos^2\frac{w}{2}\,dw$$
3. $$\int \sin 3t\sin t\,dt$$
4. $$\int \cot^5(2t)\,dt$$
5. $$\int \tan^{-\frac{3}{2}} x\sec^4 x\,dx$$

## Hint

Use half-angle identities for even powers (items 1-3), the pattern for odd powers of $\cot$ (item 4), and the even-$\sec$-power trick (item 5).

## Solution

**1.** With $\sin^4 u = \dfrac{3-4\cos 2u+\cos 4u}{8}$ and $u = 6x$,

$$\int\sin^4 6x\,dx = \frac{1}{8}\left(3x-\frac{4\sin 12x}{12}+\frac{\sin 24x}{24}\right)+C = \boxed{\frac{3x}{8}-\frac{\sin 12x}{24}+\frac{\sin 24x}{192}+C}.$$

**2.** Write the integrand as $\left(\sin\frac{w}{2}\cos\frac{w}{2}\right)^2\sin^2\frac{w}{2} = \dfrac{\sin^2 w}{4}\cdot\dfrac{1-\cos w}{2}$, so

$$\int\sin^4\frac{w}{2}\cos^2\frac{w}{2}\,dw = \frac{1}{8}\int\sin^2 w\,dw - \frac{1}{8}\int\sin^2 w\cos w\,dw.$$

The first piece is $\dfrac{1}{8}\left(\dfrac{w}{2}-\dfrac{\sin 2w}{4}\right)$ and the second is $\dfrac{\sin^3 w}{24}$, so

$$\int\sin^4\frac{w}{2}\cos^2\frac{w}{2}\,dw = \boxed{\frac{w}{16}-\frac{\sin 2w}{32}-\frac{\sin^3 w}{24}+C}.$$

**3.** By the product-to-sum identity,

$$\int\sin 3t\sin t\,dt = \frac{1}{2}\int\left(\cos 2t-\cos 4t\right)dt = \boxed{\frac{\sin 2t}{4}-\frac{\sin 4t}{8}+C}.$$

**4.** Let $u = 2t$, so $dt = \dfrac{du}{2}$, and use $\cot^5 u = \cot^3 u\left(\csc^2 u-1\right)$. Following the same pattern as the worked example,

$$\int\cot^5 u\,du = -\frac{\cot^4 u}{4}+\frac{\cot^2 u}{2}+\ln|\sin u|+C,$$

and substituting $u = 2t$,

$$\int\cot^5(2t)\,dt = \boxed{-\frac{\cot^4 2t}{8}+\frac{\cot^2 2t}{4}+\frac{1}{2}\ln|\sin 2t|+C}.$$

**5.** This is the same integral as in the worked example,

$$\int\tan^{-\frac{3}{2}} x\sec^4 x\,dx = \boxed{-2\tan^{-\frac{1}{2}} x+\frac{2}{3}\tan^{\frac{3}{2}} x+C}.$$
