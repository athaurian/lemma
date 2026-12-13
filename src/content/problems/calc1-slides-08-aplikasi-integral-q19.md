---
id: calc1-slides-08-aplikasi-integral-q19
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Volume Benda Putar
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 19
question_label: '1'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q19.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 26)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The radical over 4 - y^2 is drawn as a vector rule in the slide, which is why the text layer omits it. Its extent was measured from the page geometry and covers 4 - y^2.
- The line x = 1 cuts through the region, so horizontal slices sweep discs near y = 0 and annuli near y = +/-2. The solution handles both parts.
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-aplikasi-integral-q07
---

## Problem

Hitung volume benda putar yang diperoleh dengan cara memutar daerah yang dibatasi oleh $x = \sqrt{4 - y^2}$ dan sumbu-$y$ terhadap garis $x = 1$.

## Hint

The curve is the right half of the circle $x^2 + y^2 = 4$, and the region is $0 \le x \le h(y)$ with $h(y) = \sqrt{4 - y^2}$. Slice horizontally. The line $x = 1$ cuts the region, so a slice at height $y$ sweeps a disc when $h(y) \ge 1$ and an annulus when $h(y) < 1$.

## Solution

The region is $0 \le x \le h(y)$, $h(y) = \sqrt{4 - y^2}$, for $-2 \le y \le 2$. A point $x$ of the slice at height $y$ traces a circle of radius $|x - 1|$. Over $x \in [0, h]$ these radii fill the interval from $\min(1, 1 - h)$ to $\max(1, |h - 1|)$, and since $0 \le h \le 2$ the outer radius is always $1$. The inner radius is $0$ when $h \ge 1$, that is when $|y| \le \sqrt{3}$, and it is $1 - h$ otherwise. Therefore

$$V = \pi\int_{-\sqrt{3}}^{\sqrt{3}}dy + 2\pi\int_{\sqrt{3}}^{2}\left[1 - (1 - h)^2\right]dy = 2\pi\sqrt{3} + 2\pi\int_{\sqrt{3}}^{2}\left(2h - h^2\right)dy.$$

Using $h = \sqrt{4 - y^2}$,

$$\int_{\sqrt{3}}^{2}2h\,dy = \left[y\sqrt{4 - y^2} + 4\arcsin\frac{y}{2}\right]_{\sqrt{3}}^{2} = \frac{2\pi}{3} - \sqrt{3},$$

$$\int_{\sqrt{3}}^{2}h^2\,dy = \int_{\sqrt{3}}^{2}\left(4 - y^2\right)dy = \frac{16}{3} - 3\sqrt{3}.$$

Subtracting,

$$\int_{\sqrt{3}}^{2}\left(2h - h^2\right)dy = \frac{2\pi}{3} + 2\sqrt{3} - \frac{16}{3},$$

and

$$V = 2\pi\sqrt{3} + 2\pi\left(\frac{2\pi}{3} + 2\sqrt{3} - \frac{16}{3}\right) = \frac{4\pi^2}{3} + 6\pi\sqrt{3} - \frac{32\pi}{3} = \frac{2\pi\left(2\pi + 9\sqrt{3} - 16\right)}{3}.$$

The volume is $\boxed{\frac{2\pi(2\pi + 9\sqrt{3} - 16)}{3}} \approx 12.30$ cubic units.
