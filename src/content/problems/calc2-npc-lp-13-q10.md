---
id: "calc2-npc-lp-13-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{1}\int_{y/2}^{1} y\cos\left(x^{3}\right)dx\,dy$$

Revisi (opsional apabila mau mengerjakan ulang soal ini bagi yang sudah mengumpulkan pekerjaan soal aslinya):

$$\int_{0}^{1}\int_{y}^{1} y\cos\left(x^{3}\right)dx\,dy$$

## Hint

Reverse the order of integration. The region $0 \le y \le 1$, $y/2 \le x \le 1$ is described in the other order by $0 \le x \le 1$ with $0 \le y \le \min(1, 2x)$.

## Solution

For the printed problem, the region is $0 \le y \le 1$ and $y/2 \le x \le 1$. In the order $dx\,dy$ the integrand $\cos\left(x^{3}\right)$ has no elementary antiderivative, so reverse the order. The region splits at $x = \frac{1}{2}$:

- for $0 \le x \le \frac{1}{2}$ we have $0 \le y \le 2x$,
- for $\frac{1}{2} \le x \le 1$ we have $0 \le y \le 1$,

Then

$$\int_{0}^{1/2}\int_{0}^{2x} y\cos\left(x^{3}\right)dy\,dx + \int_{1/2}^{1}\int_{0}^{1} y\cos\left(x^{3}\right)dy\,dx.$$

The inner integrals give $2x^{2}\cos\left(x^{3}\right)$ and $\frac{1}{2}\cos\left(x^{3}\right)$, so

$$\int_{0}^{1/2} 2x^{2}\cos\left(x^{3}\right)dx = \frac{2}{3}\left[\sin\left(x^{3}\right)\right]_{0}^{1/2} = \frac{2}{3}\sin\left(\frac{1}{8}\right),$$

and the total is

$$\frac{2}{3}\sin\left(\frac{1}{8}\right) + \frac{1}{2}\int_{1/2}^{1}\cos\left(x^{3}\right)dx \approx 0.2992475315.$$

The remaining integral is non-elementary.

For the revision, reversing the order of $\int_{0}^{1}\int_{y}^{1}$ gives $\int_{0}^{1}\int_{0}^{x}$:

$$\int_{0}^{1}\int_{0}^{x} y\cos\left(x^{3}\right)dy\,dx = \int_{0}^{1}\frac{x^{2}}{2}\cos\left(x^{3}\right)dx = \frac{1}{6}\left[\sin\left(x^{3}\right)\right]_{0}^{1} = \frac{\sin 1}{6}.$$

$$\boxed{\frac{2}{3}\sin\left(\frac{1}{8}\right) + \frac{1}{2}\int_{1/2}^{1}\cos\left(x^{3}\right)dx \approx 0.2992475315}$$
