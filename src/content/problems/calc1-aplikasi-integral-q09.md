---
id: calc1-aplikasi-integral-q09
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Volume Benda Putar
paper_slug: calc1-aplikasi-integral
question_number: 9
question_label: '3'
points: null
language: id
topics:
- integral-applications
- definite-integrals
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q09.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 26)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 26, of slide page 26 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- Multi-part problem. Parts a to d share the setup and stay in one file.
- No rubric or answer key exists for this practice sheet. The answers were checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q21
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q21
---

## Problem

3. Carilah volume benda yang dihasilkan apabila kurva $y = 3 + 2x - x^2$ diputar mengelilingi

a. Sumbu-x

b. Sumbu-y

c. Garis $y = -1$

d. Garis $x = 4$

## Hint

Rewrite the parabola as $y = 4 - (x - 1)^2$, with x-intercepts at $x = -1$ and $x = 3$. Use washers when the axis of rotation is horizontal and cylindrical shells when it is vertical, and shift $u = x - 1$ to evaluate the symmetric integrals.

## Solution

Complete the square,

$$y = 3 + 2x - x^2 = 4 - (x - 1)^2,$$

with x-intercepts $x = -1$ and $x = 3$. Write $u = x - 1$, so $u$ runs over $[-2, 2]$ and $y = 4 - u^2$.

**a. About the x-axis.** Washers with radius $y$:

$$V_a = \pi\int_{-1}^{3} y^2\,dx = \pi\int_{-2}^{2}\left(4 - u^2\right)^2 du = \pi\int_{-2}^{2}\left(16 - 8u^2 + u^4\right)du.$$

The integrand is even,

$$V_a = 2\pi\left[16u - \frac{8u^3}{3} + \frac{u^5}{5}\right]_{0}^{2} = 2\pi\left(32 - \frac{64}{3} + \frac{32}{5}\right) = 2\pi\cdot\frac{256}{15} = \boxed{\frac{512\pi}{15}}.$$

**b. About the y-axis.** Shells at radius $r = x$. For $r \ge 0$ the right branch has height $y(r) = 3 + 2r - r^2$, and the left branch at the same radius has height $y(-r) = 3 - 2r - r^2 \le y(r)$. The shells of the left part sweep the same space as the taller right part, and the radius never exceeds 3:

$$V_b = 2\pi\int_{0}^{3} r\left(3 + 2r - r^2\right)dr = 2\pi\left[\frac{3r^2}{2} + \frac{2r^3}{3} - \frac{r^4}{4}\right]_{0}^{3} = 2\pi\left(\frac{27}{2} + 18 - \frac{81}{4}\right) = \boxed{\frac{45\pi}{2}}.$$

**c. About the line $y = -1$.** Washers with outer radius $y + 1$ and inner radius $1$:

$$V_c = \pi\int_{-1}^{3}\left[(y + 1)^2 - 1\right]dx = \pi\int_{-2}^{2}\left[\left(5 - u^2\right)^2 - 1\right]du = \pi\int_{-2}^{2}\left(24 - 10u^2 + u^4\right)du.$$

The integrand is even,

$$V_c = 2\pi\left[24u - \frac{10u^3}{3} + \frac{u^5}{5}\right]_{0}^{2} = 2\pi\left(48 - \frac{80}{3} + \frac{32}{5}\right) = \boxed{\frac{832\pi}{15}}.$$

**d. About the line $x = 4$.** Shells at radius $4 - x = 3 - u$:

$$V_d = 2\pi\int_{-1}^{3}(4 - x)y\,dx = 2\pi\int_{-2}^{2}(3 - u)\left(4 - u^2\right)du = 2\pi\int_{-2}^{2}\left(12 - 4u - 3u^2 + u^3\right)du.$$

The odd terms integrate to zero and the even part is symmetric,

$$V_d = 2\pi\left(12\cdot 4 - 3\cdot\frac{16}{3}\right) = 2\pi\left(48 - 16\right) = \boxed{64\pi}.$$

Parts a and b have volumes $\frac{512\pi}{15}$ and $\frac{45\pi}{2}$ cubic units. Parts c and d have volumes $\frac{832\pi}{15}$ and $64\pi$ cubic units.
