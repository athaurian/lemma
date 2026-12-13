---
id: "calc1-worksheet-10-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 10: Teknik Integrasi (2)"
paper_slug: "calc1-worksheet-10"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
choices: []
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-10-q01.py"
rubric_typo_suspected: false
source_files:
  - "calc_01/worksheets/worksheet_10.pdf (p. 1-2)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Formulas a, d, e come from the PDF text layer. Formulas b and c are raster equation images and were reconstructed from the embedded bitmaps."
  - "In 1b the exponent is a stacked fraction 1/2 preceded by a thin bar at fraction-bar height, read as -1/2. If the bar is a split fraction bar the exponent would be +1/2. The antiderivative method is the same either way."
---

## Problem

1. Tentukan hasil dari integral tak tentu berikut ini.

a. $\int \sin^4(2x)\,dx$

b. $\int \sin^{-1/2} 5x \, \cos^5 5x \, dx$

c. $\int \sin 4x \cos 5x \, dx$

d. $\int \sec^5(5x)\tan(5x)\,dx$

e. $\int \csc^{10}(4x)\cot^3(4x)\,dx$

## Hint

Reduce powers with standard identities before integrating: half-angle formulas for even powers of sine, $u = \sin(5x)$ when a cosine factor is odd, product-to-sum for $\sin 4x\cos 5x$, and $u$-substitution with $u = \sec(5x)$ or $u = \csc(4x)$ for the secant-tangent and cosecant-cotangent products.

## Solution

**a.** Use $\sin^4(2x) = \left(\frac{1-\cos 4x}{2}\right)^2 = \frac{1}{4} - \frac{\cos 4x}{2} + \frac{\cos^2 4x}{4}$ and then $\cos^2 4x = \frac{1+\cos 8x}{2}$:

$$\sin^4(2x) = \frac{3}{8} - \frac{\cos 4x}{2} + \frac{\cos 8x}{8},$$

$$\int \sin^4(2x)\,dx = \boxed{\frac{3x}{8} - \frac{\sin 4x}{8} + \frac{\sin 8x}{64} + C}.$$

**b.** Let $u = \sin 5x$, so $du = 5\cos 5x\,dx$ and $\cos^5 5x\,dx = (1-u^2)^2 \cos 5x\,dx = \frac{1}{5}(1-u^2)^2\,du$:

$$\int \sin^{-1/2} 5x \cos^5 5x\,dx = \frac{1}{5}\int u^{-1/2}(1-u^2)^2\,du = \frac{1}{5}\int \left(u^{-1/2} - 2u^{3/2} + u^{7/2}\right)du,$$

$$= \boxed{\frac{2}{5}u^{1/2} - \frac{4}{25}u^{5/2} + \frac{2}{45}u^{9/2} + C}, \qquad u = \sin 5x.$$

**c.** Product-to-sum: $\sin 4x \cos 5x = \frac{1}{2}\left[\sin 9x + \sin(-x)\right] = \frac{1}{2}(\sin 9x - \sin x)$:

$$\int \sin 4x \cos 5x\,dx = \frac{1}{2}\left(-\frac{\cos 9x}{9} + \cos x\right) + C = \boxed{\frac{\cos x}{2} - \frac{\cos 9x}{18} + C}.$$

**d.** Let $u = \sec(5x)$, so $du = 5\sec(5x)\tan(5x)\,dx$:

$$\int \sec^5(5x)\tan(5x)\,dx = \frac{1}{5}\int u^4\,du = \boxed{\frac{\sec^5(5x)}{25} + C}.$$

**e.** Let $u = \csc(4x)$, so $du = -4\csc(4x)\cot(4x)\,dx$ and $\cot^2 4x = u^2 - 1$:

$$\int \csc^{10}(4x)\cot^3(4x)\,dx = -\frac{1}{4}\int u^9(u^2-1)\,du = -\frac{u^{12}}{48} + \frac{u^{10}}{40} + C,$$

$$= \boxed{\frac{\csc^{10}(4x)}{40} - \frac{\csc^{12}(4x)}{48} + C}.$$
