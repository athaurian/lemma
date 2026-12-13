---
id: calc1-slides-08-aplikasi-integral-q21
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Volume Benda Putar
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 21
question_label: '3'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q21.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 26)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Multi-part problem. Parts a to d share one setup and stay in one file.
- The slide does not name the region explicitly. It is taken as the area bounded by the parabola and the x-axis, the standard reading of this exercise.
- Exercise from the Latihan slide. No answer key is printed, so the answers were computed and checked with SymPy.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-aplikasi-integral-q09
---

## Problem

Carilah volume benda yang dihasilkan apabila kurva $y = 3 + 2x - x^2$ diputar mengelilingi

a. Sumbu-x

b. Sumbu-y

c. Garis $y = -1$

d. Garis $x = 4$

## Hint

Complete the square as $y = 4 - (x - 1)^2$, with x-intercepts at $x = -1$ and $x = 3$, and shift $u = x - 1$. Use washers for horizontal axes and shells for vertical axes.

## Solution

Complete the square,

$$y = 3 + 2x - x^2 = 4 - (x - 1)^2,$$

so the parabola meets the x-axis at $x = -1$ and $x = 3$. Write $u = x - 1$, which runs over $[-2, 2]$, with $y = 4 - u^2$.

**a. About the x-axis.** Washers of radius $y$:

$$V_a = \pi\int_{-1}^{3}y^2\,dx = \pi\int_{-2}^{2}\left(4 - u^2\right)^2du = 2\pi\left[16u - \frac{8u^3}{3} + \frac{u^5}{5}\right]_{0}^{2} = 2\pi\cdot\frac{256}{15} = \boxed{\frac{512\pi}{15}}.$$

**b. About the y-axis.** Shells at radius $r = |x|$. For $0 \le r \le 1$ both branches of the parabola exist at that radius, and the right branch $y(r) = 3 + 2r - r^2$ is the taller one. The two shells coincide, so only the taller one counts. For $1 \le r \le 3$ only the right branch exists. Therefore

$$V_b = 2\pi\int_{0}^{3}r\left(3 + 2r - r^2\right)dr = 2\pi\left[\frac{3r^2}{2} + \frac{2r^3}{3} - \frac{r^4}{4}\right]_{0}^{3} = 2\pi\cdot\frac{45}{4} = \boxed{\frac{45\pi}{2}}.$$

**c. About the line $y = -1$.** Washers with outer radius $y + 1$ and inner radius $1$:

$$V_c = \pi\int_{-1}^{3}\left[(y + 1)^2 - 1\right]dx = \pi\int_{-2}^{2}\left[\left(5 - u^2\right)^2 - 1\right]du = \pi\int_{-2}^{2}\left(24 - 10u^2 + u^4\right)du.$$

By symmetry,

$$V_c = 2\pi\left(48 - \frac{80}{3} + \frac{32}{5}\right) = \boxed{\frac{832\pi}{15}}.$$

**d. About the line $x = 4$.** Shells at radius $4 - x = 3 - u$:

$$V_d = 2\pi\int_{-1}^{3}(4 - x)y\,dx = 2\pi\int_{-2}^{2}(3 - u)\left(4 - u^2\right)du = 2\pi\int_{-2}^{2}\left(12 - 4u - 3u^2 + u^3\right)du.$$

The odd terms integrate to zero, leaving

$$V_d = 2\pi\left(12\cdot 4 - 3\cdot\frac{16}{3}\right) = 2\pi(48 - 16) = \boxed{64\pi}.$$

The four volumes are $\frac{512\pi}{15}$, $\frac{45\pi}{2}$, $\frac{832\pi}{15}$ and $64\pi$ cubic units.
