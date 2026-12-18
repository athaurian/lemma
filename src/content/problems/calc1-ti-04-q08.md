---
id: "calc1-ti-04-q08"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 4 Kalkulus 1"
paper_slug: "calc1-ti-04"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-ti-04-q08.py"
source_files:
  - "calc_01/assignments/ti_04.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The statement lives only in an embedded image on page 4, so it was reconstructed from the raster: the integrand reads sin(x/a), the bounds are 0 and 2026*pi."
  - "The parameter condition is a in Z followed by a narrow oval subscript, transcribed as Z_{>0} (the set of positive integers)."
  - "The delimiter before sin renders like a parenthesis while the closing one is a vertical bar. The integrand is transcribed with absolute value because the closing bar and the context point to |sin(x/a)|."
---

## Problem

Untuk $a \in \mathbb{Z}_{>0}$, evaluasi integral berikut dalam bentuk rumus yang berlaku bagi semua $a$:

$$\int_0^{2026\pi}\left|\sin\left(\frac{x}{a}\right)\right|dx$$

## Hint

The function $|\sin u|$ is $\pi$-periodic with $\int_0^\pi |\sin u|\,du = 2$. Substitute $u = x/a$, then split the resulting interval into whole blocks of length $\pi$ and one remainder.

## Solution

Write $n = |a| = a$. Since $a$ is a positive integer, $n \ge 1$. Substitute

$$u = \frac{x}{a}, \qquad dx = a\,du.$$

The bounds $x = 0$ and $x = 2026\pi$ become $u = 0$ and $u = \dfrac{2026\pi}{a}$. Because $|\sin u|$ is even and $\pi$-periodic, the integral with the signed limit equals the integral with the positive limit:

$$\int_0^{2026\pi}\left|\sin\left(\frac{x}{a}\right)\right|dx = |a|\int_0^{2026\pi/|a|}|\sin u|\,du.$$

The function $|\sin u|$ has period $\pi$ and $\int_0^\pi |\sin u|\,du = 2$. Write

$$\frac{2026}{|a|} = m + r, \qquad m = \left\lfloor\frac{2026}{|a|}\right\rfloor, \quad 0 \le r < 1.$$

The upper limit is $U = (m+r)\pi$. The integral over the $m$ whole blocks equals $2m$, and the remainder contributes

$$\int_{m\pi}^{(m+r)\pi}|\sin u|\,du = \int_0^{r\pi}\sin u\,du = 1-\cos(r\pi).$$

So the general formula is

$$\boxed{\int_0^{2026\pi}\left|\sin\left(\frac{x}{a}\right)\right|dx = |a|\left(2\left\lfloor\frac{2026}{|a|}\right\rfloor + 1 - \cos\left(\pi\left\{\frac{2026}{|a|}\right\}\right)\right)},$$

where $\{2026/|a|\}$ is the fractional part of $2026/|a|$.

If $|a|$ divides $2026$ (for example $a = 1, 2, 1013, 2026$), then $r = 0$ and the value is $|a|\cdot 2\cdot\dfrac{2026}{|a|} = 4052$. For $a = 3$ the value is $3\left(1350 + 1 - \cos\frac{\pi}{3}\right) = 4051.5$.
