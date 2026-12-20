---
id: "calc2-npc-lp-01-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 36
question_label: "16"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan nilai dari integral tentu berikut:

$$\int_0^{\frac{\pi}{2}} \sqrt{\tan(x)}\,dx$$

## Hint

Substitute $u = \sqrt{\tan x}$, then use the symmetry $u \mapsto \frac{1}{u}$ on $(0, \infty)$ to evaluate the resulting rational integral.

## Solution

Let $u = \sqrt{\tan x}$. Then $\tan x = u^2$ and $\sec^2 x\,dx = 2u\,du$. Since $\sec^2 x = 1 + u^4$, we get $dx = \frac{2u}{1 + u^4}\,du$; as $x$ runs from $0$ to $\frac{\pi}{2}$, $u$ runs from $0$ to $\infty$. Hence

$$I = \int_0^\infty u\cdot\frac{2u}{1 + u^4}\,du = 2\int_0^\infty\frac{u^2}{1 + u^4}\,du = 2J.$$

To evaluate $J$: the substitution $u = \frac{1}{v}$ gives

$$J = \int_0^\infty\frac{u^2}{1+u^4}\,du = \int_0^\infty\frac{1}{1+v^4}\,dv = K.$$

Therefore

$$J + K = 2J = \int_0^\infty \frac{1 + u^2}{1 + u^4}\,du = \int_0^\infty \frac{1 + \frac{1}{u^2}}{u^2 + \frac{1}{u^2}}\,du,$$

where the last form comes from dividing numerator and denominator by $u^2$. With $w = u - \frac{1}{u}$, $dw = \left(1 + \frac{1}{u^2}\right)du$ and $u^2 + \frac{1}{u^2} = w^2 + 2$; as $u$ runs from $0$ to $\infty$, $w$ runs from $-\infty$ to $\infty$. Thus

$$2J = \int_{-\infty}^{\infty}\frac{dw}{w^2 + 2} = \frac{1}{\sqrt{2}}\left[\arctan\left(\frac{w}{\sqrt{2}}\right)\right]_{-\infty}^{\infty} = \frac{\pi}{\sqrt{2}},$$

so $J = \frac{\pi}{2\sqrt{2}}$ and

$$\boxed{I = 2J = \frac{\pi}{\sqrt{2}}}.$$
