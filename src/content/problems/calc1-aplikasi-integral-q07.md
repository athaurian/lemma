---
id: calc1-aplikasi-integral-q07
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Volume Benda Putar
paper_slug: calc1-aplikasi-integral
question_number: 7
question_label: '1'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q07.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 26)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 26, of slide page 26 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- The radical in x = sqrt(4 - y^2) is drawn as a vector rule in the slide, which is why the text layer omits it. Its extent was measured from the page geometry and it covers 4 - y^2.
- The line x = 1 passes through the region, and slices sweep annuli rather than discs. The solution handles both parts of the region.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q19
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q19
---

## Problem

1. Hitung volume benda putar yang diperoleh dengan cara memutar daerah yang dibatasi oleh $x = \sqrt{4 - y^2}$ dan sumbu-$y$ terhadap garis $x = 1$.

## Hint

The curve is the right half of the circle $x^2 + y^2 = 4$, and the region is $0 \le x \le \sqrt{4 - y^2}$. Slice perpendicular to the line $x = 1$, which cuts through the region. Each slice sweeps an annulus.

## Solution

The curve $x = \sqrt{4 - y^2}$ is the right half of the circle of radius 2, and the region between it and the y-axis is

$$0 \le x \le h(y), \qquad h(y) = \sqrt{4 - y^2}, \qquad -2 \le y \le 2.$$

Rotate the horizontal slice at height $y$ about the line $x = 1$. A point $x$ of the slice traces a circle of radius $|x - 1|$. As $x$ runs over $[0, h(y)]$ these radii cover an annulus with

$$R_{\text{out}} = \max_{x \in [0,h]} |x - 1| = \max(1, |h - 1|) = 1 \quad (0 \le h \le 2),$$

$$R_{\text{in}} = \min_{x \in [0,h]} |x - 1| = 1 - h \text{ when } h < 1, \qquad R_{\text{in}} = 0 \text{ when } h \ge 1.$$

Here $h \ge 1$ exactly when $|y| \le \sqrt{3}$. The cross-sectional area is $\pi$ on $[-\sqrt{3}, \sqrt{3}]$ and $\pi\left[1 - (1 - h)^2\right]$ on the outer parts. The volume is

$$V = \pi\int_{-2}^{2} dy - 2\pi\int_{\sqrt{3}}^{2}\left(1 - \sqrt{4 - y^2}\right)^2 dy.$$

The first term is $4\pi$. For the second term, expand the square and use the standard circle integrals

$$\int_{\sqrt{3}}^{2}\left(5 - y^2\right)dy = \left[5y - \frac{y^3}{3}\right]_{\sqrt{3}}^{2} = \frac{22}{3} - 4\sqrt{3},$$

$$\int_{\sqrt{3}}^{2}\sqrt{4 - y^2}\,dy = \left[\frac{y}{2}\sqrt{4 - y^2} + 2\arcsin\frac{y}{2}\right]_{\sqrt{3}}^{2} = \frac{\pi}{3} - \frac{\sqrt{3}}{2}.$$

The bracket is

$$\left(\frac{22}{3} - 4\sqrt{3}\right) - 2\left(\frac{\pi}{3} - \frac{\sqrt{3}}{2}\right) = \frac{22}{3} - 3\sqrt{3} - \frac{2\pi}{3},$$

and

$$V = 4\pi - 2\pi\left(\frac{22}{3} - 3\sqrt{3} - \frac{2\pi}{3}\right) = \frac{4\pi^2}{3} + 6\sqrt{3}\pi - \frac{32\pi}{3} = \frac{2\pi\left(2\pi + 9\sqrt{3} - 16\right)}{3}.$$

The volume is $\boxed{\frac{2\pi(2\pi + 9\sqrt{3} - 16)}{3}} \approx 12.30$ cubic units.
