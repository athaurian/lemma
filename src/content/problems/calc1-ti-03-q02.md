---
id: "calc1-ti-03-q02"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 3 Kalkulus 1"
paper_slug: "calc1-ti-03"
question_number: 2
question_label: "2"
points: 10
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/assignments/ti_03.pdf (p. 2)"
rubric_files:
  - "calc_01/assignments/solutions/solusi_rubrik_tugas_individu_3.pdf (p. 3-4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The radical in the denominator is a drawn glyph that is absent from the text layer. The denominator is transcribed as the square root of 1 minus x squared, following the official rubric, which uses dv = x over the square root of 1 minus x squared and v = minus the square root of 1 minus x squared."
  - "The rubric prints du = 1/(1-x^2) dx, but the following steps (uv - integral v du) only close with du = dx over the square root of 1 minus x squared. The transcription keeps the mathematically consistent form."
---

## Problem

Tentukan hasil integral berikut menggunakan metode integral parsial:

$$\int \frac{x\sin^{-1} x}{\sqrt{1-x^2}}\,dx$$

## Hint

Take $u = \sin^{-1} x$ so that $du = \frac{1}{\sqrt{1-x^2}}\,dx$, which consumes the whole denominator. Then $dv = \frac{x}{\sqrt{1-x^2}}\,dx$ integrates by substituting $t = 1 - x^2$.

## Solution

Let

$$u = \sin^{-1} x, \qquad dv = \frac{x}{\sqrt{1-x^2}}\,dx.$$

Then

$$du = \frac{1}{\sqrt{1-x^2}}\,dx$$

and, with $t = 1 - x^2$ and $dt = -2x\,dx$,

$$v = \int \frac{x}{\sqrt{1-x^2}}\,dx = -\frac{1}{2}\int t^{-1/2}\,dt = -t^{1/2} = -\sqrt{1-x^2}.$$

Apply integration by parts, $\int u\,dv = uv - \int v\,du$:

$$\int \frac{x\sin^{-1} x}{\sqrt{1-x^2}}\,dx = -\sqrt{1-x^2}\,\sin^{-1} x - \int\left(-\sqrt{1-x^2}\right)\frac{1}{\sqrt{1-x^2}}\,dx$$

$$= -\sqrt{1-x^2}\,\sin^{-1} x + \int 1\,dx = \boxed{-\sqrt{1-x^2}\,\sin^{-1} x + x + C}.$$

Differentiating back confirms the result.

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX):

- Gunakan metode integral parsial dengan $u$ dan $dv$: $u = \sin^{-1} x \rightarrow du = \frac{1}{\sqrt{1-x^2}}\,dx$ and $dv = \frac{x}{\sqrt{1-x^2}}\,dx$
- Cari $v$ dengan substitusi: $v = \int \frac{x}{1-x^2}\,dx$
- Misal $t = 1 - x^2$, maka $dt = -2x\,dx$, sehingga $x\,dx = -\frac{1}{2}\,dt$
- $v = \int \frac{1}{\sqrt{t}}\left(-\frac{1}{2}\right)dt = -\frac{1}{2}\int t^{-1/2}\,dt = -t^{1/2} = -\sqrt{1-x^2}$
- Substitusi ke rumus integral parsial: $\int \frac{x\sin^{-1} x}{1-x^2}\,dx = uv - \int v\,du$
- $= \sin^{-1} x(-\sqrt{1-x^2}) - \int(-\sqrt{1-x^2})\left(\frac{1}{\sqrt{1-x^2}}\right)dx$
- $= -\sqrt{1-x^2}\,\sin^{-1} x - \int(-1)\,dx$
- $= -\sqrt{1-x^2}\,\sin^{-1} x + x + C$

Grading breakdown (verbatim, Indonesian):

- Memilih $u$ dan $dv$ dengan benar (masing-masing 1 poin) (Nilai max 2)
- Memperoleh $du$ dengan benar (Nilai max 1)
- Memperoleh $v$ dengan benar (Nilai max 2)
- Menerapkan rumus integral parsial dengan benar (jika hasil sebelumnya salah, tapi penerapan rumus benar, tetap berikan poin penuh) (Nilai max 2)
- Melakukan integral dengan tepat (Nilai max 3), dengan $[-1]$ jika lupa $+C$
- **Total: 10**
