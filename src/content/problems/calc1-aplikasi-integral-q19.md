---
id: calc1-aplikasi-integral-q19
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Area Permukaan Benda Putar
paper_slug: calc1-aplikasi-integral
question_number: 19
question_label: '3'
points: null
language: id
topics:
- integral-applications
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q19.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 38)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 38, of slide page 38 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q31
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q31
---

## Problem

3. Carilah luas permukaan benda putar dari kurva $y = 4 + 3x^2$ dengan $1 \le x \le 2$ yang mengelilingi sumbu-$y$.

## Hint

For rotation about the y-axis use $S = 2\pi\int x\sqrt{1 + (y')^2}\,dx$ with the shell radius $x$. A substitution $u = 1 + 36x^2$ finishes the integral.

## Solution

Differentiate,

$$y' = 6x, \qquad 1 + (y')^2 = 1 + 36x^2.$$

For rotation about the y-axis the surface area of the shell at radius $x$ is $2\pi x\,ds$, so

$$S = 2\pi\int_{1}^{2}x\sqrt{1 + 36x^2}\,dx.$$

Substitute $u = 1 + 36x^2$, $du = 72x\,dx$, with $u = 37$ at $x = 1$ and $u = 145$ at $x = 2$:

$$S = \frac{2\pi}{72}\int_{37}^{145}u^{1/2}\,du = \frac{\pi}{36}\cdot\frac{2}{3}\left[u^{3/2}\right]_{37}^{145} = \frac{\pi}{54}\left(145\sqrt{145} - 37\sqrt{37}\right).$$

The surface area is $\boxed{\frac{\pi}{54}\left(145\sqrt{145} - 37\sqrt{37}\right)} \approx 88.49$ square units.
