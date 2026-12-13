---
id: "calc1-worksheet-10-q02"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 10: Teknik Integrasi (2)"
paper_slug: "calc1-worksheet-10"
question_number: 2
question_label: "2"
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
verification_script: "pipeline/verify/calc1-worksheet-10-q02.py"
rubric_typo_suspected: false
source_files:
  - "calc_01/worksheets/worksheet_10.pdf (p. 2-3)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "All six formulas are raster equation images with no text layer. They were reconstructed glyph by glyph from the embedded bitmaps."
  - "2b: the vinculum of the square root extends past the radicand in the source, which is a Word equation rendering artifact."
---

## Problem

2. Gunakan **substitusi trigonometri** untuk menentukan integral tak tentu berikut ini.

a. $\int x^3\sqrt{1-x^2}\,dx$

b. $\int \dfrac{x^3}{\sqrt{25-x^2}}\,dx$

c. $\int \dfrac{\sqrt{1+x^2}}{x}\,dx$

d. $\int \dfrac{dx}{\sqrt{1+9x^2}}$

e. $\int \dfrac{dx}{\sqrt{x^2-49}}$

f. $\int \sqrt{5-4x-x^2}\,dx$

## Hint

Pick the substitution from the radical's shape: $x = \sin\theta$ for $\sqrt{1-x^2}$, $x = 5\sin\theta$ for $\sqrt{25-x^2}$, $x = \tan\theta$ for $\sqrt{1+x^2}$, $3x = \tan\theta$ for $\sqrt{1+9x^2}$, $x = 7\sec\theta$ for $\sqrt{x^2-49}$. For (f) complete the square first: $5-4x-x^2 = 9-(x+2)^2$.

## Solution

**a.** With $x = \sin\theta$, $dx = \cos\theta\,d\theta$ and $\sqrt{1-x^2} = \cos\theta$:

$$\int x^3\sqrt{1-x^2}\,dx = \int \sin^3\theta\cos^2\theta\,d\theta.$$

Put $u = \cos\theta$, $du = -\sin\theta\,d\theta$ and use $\sin^2\theta = 1-u^2$:

$$\int (1-u^2)u^2(-du) = \int (u^4-u^2)\,du = \frac{u^5}{5} - \frac{u^3}{3} + C,$$

$$\int x^3\sqrt{1-x^2}\,dx = \boxed{\frac{(1-x^2)^{5/2}}{5} - \frac{(1-x^2)^{3/2}}{3} + C}.$$

**b.** With $x = 5\sin\theta$, $dx = 5\cos\theta\,d\theta$ and $\sqrt{25-x^2} = 5\cos\theta$:

$$\int \frac{x^3}{\sqrt{25-x^2}}\,dx = \int 125\sin^3\theta\,d\theta.$$

Since $\int\sin^3\theta\,d\theta = -\cos\theta + \frac{\cos^3\theta}{3}$ and $\cos\theta = \frac{\sqrt{25-x^2}}{5}$:

$$\int \frac{x^3}{\sqrt{25-x^2}}\,dx = -125\cos\theta + \frac{125\cos^3\theta}{3} + C = \boxed{-25\sqrt{25-x^2} + \frac{(25-x^2)^{3/2}}{3} + C}.$$

**c.** With $x = \tan\theta$, $dx = \sec^2\theta\,d\theta$ and $\sqrt{1+x^2} = \sec\theta$:

$$\int \frac{\sqrt{1+x^2}}{x}\,dx = \int \frac{\sec^3\theta}{\tan\theta}\,d\theta = \int \frac{d\theta}{\sin\theta\cos^2\theta}.$$

Write $\frac{1}{\sin\theta\cos^2\theta} = \frac{\sin\theta}{\cos^2\theta\,(1-\cos^2\theta)}$ and put $w = \cos\theta$, $dw = -\sin\theta\,d\theta$:

$$\int \frac{-dw}{w^2(1-w^2)} = \int \left(-\frac{1}{w^2} - \frac{1}{1-w^2}\right)dw = \frac{1}{w} - \frac{1}{2}\ln\left|\frac{1+w}{1-w}\right| + C.$$

With $w = \cos\theta = \frac{1}{\sqrt{1+x^2}}$:

$$\int \frac{\sqrt{1+x^2}}{x}\,dx = \boxed{\sqrt{1+x^2} - \frac{1}{2}\ln\frac{\sqrt{1+x^2}+1}{\sqrt{1+x^2}-1} + C}.$$

**d.** With $3x = \tan\theta$, $3\,dx = \sec^2\theta\,d\theta$ and $\sqrt{1+9x^2} = \sec\theta$:

$$\int \frac{dx}{\sqrt{1+9x^2}} = \frac{1}{3}\int \sec\theta\,d\theta = \frac{1}{3}\ln|\sec\theta+\tan\theta| + C,$$

$$= \boxed{\frac{1}{3}\ln\left|3x+\sqrt{1+9x^2}\right| + C}.$$

**e.** With $x = 7\sec\theta$, $dx = 7\sec\theta\tan\theta\,d\theta$ and $\sqrt{x^2-49} = 7\tan\theta$:

$$\int \frac{dx}{\sqrt{x^2-49}} = \int \sec\theta\,d\theta = \ln|\sec\theta+\tan\theta| + C,$$

$$= \ln\left|\frac{x}{7} + \frac{\sqrt{x^2-49}}{7}\right| + C = \boxed{\ln\left|x+\sqrt{x^2-49}\right| + C}.$$

**f.** Complete the square: $5-4x-x^2 = 9-(x+2)^2$. With $u = x+2$, $du = dx$:

$$\int \sqrt{9-u^2}\,du = \frac{u}{2}\sqrt{9-u^2} + \frac{9}{2}\arcsin\frac{u}{3} + C,$$

$$\int \sqrt{5-4x-x^2}\,dx = \boxed{\frac{x+2}{2}\sqrt{5-4x-x^2} + \frac{9}{2}\arcsin\frac{x+2}{3} + C}.$$
