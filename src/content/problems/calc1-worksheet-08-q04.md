---
id: "calc1-worksheet-08-q04"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 8: Integral Tak Tentu & Teknik Integrasi"
paper_slug: "calc1-worksheet-08"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-08-q04.py"
source_files:
  - "calc_01/worksheets/worksheet_08.pdf (p. 2)"
  - "calc_01/worksheets/worksheet_08.pdf (p. 3)"
  - "calc_01/worksheets/worksheet_08.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Parts a to n exist only as embedded equation images (6 images on page 2, 5 on page 3, 3 on page 4) with no text layer. Each integral was transcribed from a 300 dpi render and cross-checked with hosted math-OCR (pdf_ocr_region formula mode) at the same bbox, since the raster glyphs are below direct reading resolution. The two independent readings agree on every part."
---

## Problem

4. Tentukan hasil dari setiap integral tak tentu berikut menggunakan metode yang sudah Anda pelajari.

a. $\int (3t^2 + 2\csc^2 t)\,dt$

b. $\int \dfrac{y^3 - 9y^2 + 20y}{y - 4}\,dy$

c. $\int \dfrac{6}{\sqrt{4 - 4x^2}}\,dx$

d. $\int -(\cos x)^2 \sin x\,dx$

e. $\int \tan x\,dx$

f. $\int \cot x\,dx$

g. $\int \dfrac{e^x}{e^{2x} + 1}\,dx$

h. $\int \cos^2 x\,dx$

i. $\int x\,4^{x^2+1}\,dx$

j. $\int \dfrac{dx}{(3 - 5x)^4}$

k. $\int \dfrac{\cot(\ln x)}{x}\,dx$

l. $\int \dfrac{dx}{9x^2 + 18x + 10}$

m. $\int x\sqrt{x + 13}\,dx$

n. $\int \dfrac{x^2 + 3x}{\sqrt{x + 4}}\,dx$

## Hint

Match each integral to a technique you have already learned, then check each answer by differentiating it. Most parts reduce to a standard form after one rewrite or one substitution, and the quadratic denominators become a single square.

## Solution

**a.** The integrand is a sum of standard forms, since $\csc^2 t$ is the derivative of $-\cot t$:

$$\int (3t^2 + 2\csc^2 t)\,dt = t^3 - 2\cot t + C.$$

**b.** Factor the numerator: $y^3 - 9y^2 + 20y = y(y^2 - 9y + 20) = y(y - 4)(y - 5)$. Dividing by $y - 4$ leaves $y(y - 5) = y^2 - 5y$.

$$\int \frac{y^3 - 9y^2 + 20y}{y - 4}\,dy = \int (y^2 - 5y)\,dy = \frac{y^3}{3} - \frac{5y^2}{2} + C.$$

**c.** Write $4 - 4x^2 = 4(1 - x^2)$, which makes the integrand $\frac{6}{2\sqrt{1 - x^2}} = \frac{3}{\sqrt{1 - x^2}}$:

$$\int \frac{6}{\sqrt{4 - 4x^2}}\,dx = 3\arcsin x + C.$$

**d.** Substitute $u = \cos x$ with $du = -\sin x\,dx$:

$$\int -(\cos x)^2 \sin x\,dx = \int u^2\,du = \frac{u^3}{3} + C = \frac{\cos^3 x}{3} + C.$$

**e.** Rewrite $\tan x = \frac{\sin x}{\cos x}$ and substitute $u = \cos x$, $du = -\sin x\,dx$:

$$\int \tan x\,dx = -\ln|\cos x| + C = \ln|\sec x| + C.$$

**f.** Rewrite $\cot x = \frac{\cos x}{\sin x}$ and substitute $u = \sin x$, $du = \cos x\,dx$:

$$\int \cot x\,dx = \ln|\sin x| + C.$$

**g.** Substitute $u = e^x$, $du = e^x\,dx$, with $e^{2x} = u^2$:

$$\int \frac{e^x}{e^{2x} + 1}\,dx = \int \frac{du}{u^2 + 1} = \arctan u + C = \arctan\left(e^x\right) + C.$$

**h.** Use $\cos^2 x = \frac{1 + \cos 2x}{2}$:

$$\int \cos^2 x\,dx = \int \frac{1 + \cos 2x}{2}\,dx = \frac{x}{2} + \frac{\sin 2x}{4} + C.$$

**i.** Substitute $u = x^2 + 1$, $du = 2x\,dx$:

$$\int x\,4^{x^2+1}\,dx = \frac{1}{2}\int 4^u\,du = \frac{4^u}{2\ln 4} + C = \frac{4^{x^2+1}}{2\ln 4} + C.$$

**j.** Substitute $u = 3 - 5x$, $du = -5\,dx$:

$$\int \frac{dx}{(3 - 5x)^4} = -\frac{1}{5}\int u^{-4}\,du = -\frac{1}{5}\cdot\frac{u^{-3}}{-3} + C = \frac{1}{15(3 - 5x)^3} + C.$$

**k.** Substitute $u = \ln x$, $du = \frac{dx}{x}$:

$$\int \frac{\cot(\ln x)}{x}\,dx = \int \cot u\,du = \ln|\sin u| + C = \ln|\sin(\ln x)| + C.$$

**l.** Complete the square: $9x^2 + 18x + 10 = (3x + 3)^2 + 1$. With $u = 3x + 3$, $du = 3\,dx$:

$$\int \frac{dx}{9x^2 + 18x + 10} = \frac{1}{3}\int \frac{du}{u^2 + 1} = \frac{1}{3}\arctan(3x + 3) + C.$$

**m.** Substitute $u = x + 13$, giving $x = u - 13$ and $dx = du$:

$$\int x\sqrt{x + 13}\,dx = \int (u - 13)u^{1/2}\,du = \int \left(u^{3/2} - 13u^{1/2}\right)du = \frac{2}{5}u^{5/2} - \frac{26}{3}u^{3/2} + C,$$

that is, $\frac{2}{5}(x + 13)^{5/2} - \frac{26}{3}(x + 13)^{3/2} + C$.

**n.** Substitute $u = x + 4$, so $x = u - 4$, $x^2 + 3x = u^2 - 5u + 4$, and $dx = du$:

$$\int \frac{x^2 + 3x}{\sqrt{x + 4}}\,dx = \int \left(u^{3/2} - 5u^{1/2} + 4u^{-1/2}\right)du = \frac{2}{5}u^{5/2} - \frac{10}{3}u^{3/2} + 8u^{1/2} + C,$$

that is, $\frac{2}{5}(x + 4)^{5/2} - \frac{10}{3}(x + 4)^{3/2} + 8\sqrt{x + 4} + C$.
