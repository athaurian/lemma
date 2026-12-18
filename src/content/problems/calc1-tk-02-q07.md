---
id: "calc1-tk-02-q07"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tugas Kelompok 2 Kalkulus 1"
paper_slug: "calc1-tk-02"
question_number: 7
question_label: "Topik 7"
points: null
language: "id"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "calc_01/assignments/tk_02.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bayangkan Anda membeli sebuah roti berbentuk bola yang memiliki kulit yang renyah dan isian yang lembut. Anda ditugaskan untuk membagikan roti itu kepada semua anggota keluarga dengan cara mengirisnya. Jika setiap irisan mempunyai lebar yang sama, apakah setiap irisan juga mempunyai luas kulit yang sama?

## Hint

Model the bread as a sphere and each slice as the zone between two parallel planes. Write the crust area as a surface-of-revolution integral and watch the integrand simplify.

## Solution

Yes. Every slice of the same width has the same crust area, wherever it is cut.

Model the bread as a sphere of radius $R$ centered at the origin and cut it with planes perpendicular to the $x$-axis. A slice between $x = x_1$ and $x = x_2$ has width $w = x_2-x_1$, and its crust is the surface obtained by revolving $y = \sqrt{R^2-x^2}$ about the $x$-axis over $[x_1, x_2]$.

For this curve,

$$y' = -\frac{x}{\sqrt{R^2-x^2}}, \qquad 1+(y')^2 = \frac{R^2}{R^2-x^2}, \qquad \sqrt{1+(y')^2} = \frac{R}{y}.$$

The crust area is

$$S = 2\pi\int_{x_1}^{x_2} y\sqrt{1+(y')^2}\,dx = 2\pi\int_{x_1}^{x_2} y\cdot\frac{R}{y}\,dx = 2\pi R\int_{x_1}^{x_2} dx = 2\pi R\,w.$$

The area depends only on the width $w$, not on where the slice is taken. As a check, a slice of maximum width $w = 2R$ has area $4\pi R^2$, the whole surface of the sphere.

Two remarks. This counts the curved outer crust only, while the flat faces of a slice expose the filling. The result is Archimedes' hat-box theorem, and it explains why equal-height zones of a sphere have equal area.
