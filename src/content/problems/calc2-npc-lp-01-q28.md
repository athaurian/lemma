---
id: "calc2-npc-lp-01-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 28
question_label: "8"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah hasil dari integral berikut:

$$\int \sqrt[3]{\tan(x)}\,dx$$

## Hint

Substitute $u = \sqrt[3]{\tan x}$, so $\tan x = u^3$ and $\sec^2 x\,dx = 3u^2\,du$ with $\sec^2 x = 1 + u^6$.

## Solution

Let $u = \sqrt[3]{\tan x}$, so $\tan x = u^3$ and $\sec^2 x\,dx = 3u^2\,du$. Since $\sec^2 x = 1 + \tan^2 x = 1 + u^6$, we get $dx = \frac{3u^2}{1 + u^6}\,du$, hence

$$\int \sqrt[3]{\tan x}\,dx = \int u\cdot\frac{3u^2}{1 + u^6}\,du = \int\frac{3u^3}{u^6 + 1}\,du.$$

Partial fractions with $u^6 + 1 = (u^2 + 1)(u^4 - u^2 + 1)$ give

$$\frac{3u^3}{u^6 + 1} = \frac{u(u^2 + 1)}{u^4 - u^2 + 1} - \frac{u}{u^2 + 1}.$$

For the second term, $\int\frac{u}{u^2+1}\,du = \frac{1}{2}\ln(u^2 + 1)$. For the first, substitute $w = u^2$, $dw = 2u\,du$:

$$\int\frac{u(u^2+1)}{u^4-u^2+1}\,du = \frac{1}{2}\int\frac{w+1}{w^2-w+1}\,dw = \frac{1}{2}\int\frac{\frac{1}{2}(2w-1)+\frac{3}{2}}{w^2-w+1}\,dw,$$

and since $w^2 - w + 1 = \left(w - \frac{1}{2}\right)^2 + \frac{3}{4}$,

$$= \frac{1}{4}\ln\left(w^2 - w + 1\right) + \frac{3}{4}\cdot\frac{2}{\sqrt{3}}\arctan\left(\frac{2w - 1}{\sqrt{3}}\right).$$

Combining the pieces and returning to $u = \sqrt[3]{\tan x}$,

$$\boxed{\int \sqrt[3]{\tan x}\,dx = -\frac{1}{2}\ln\left(u^2 + 1\right) + \frac{1}{4}\ln\left(u^4 - u^2 + 1\right) + \frac{\sqrt{3}}{2}\arctan\left(\frac{2u^2 - 1}{\sqrt{3}}\right) + C}.$$
