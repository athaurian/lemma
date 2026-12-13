---
id: calc1-aplikasi-integral-q14
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-aplikasi-integral
question_number: 14
question_label: '5'
points: null
language: id
topics:
- integral-applications
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q14.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 32, of slide page 32 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- The exponents in 30xy^3 - y^8 = 15 were confirmed against the slide text layer and are consistent with the perfect-square arc-length integrand.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q26
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q26
---

## Problem

5. Hitung panjang kurva yang dibentuk oleh persamaan $30xy^3 - y^8 = 15$ untuk $1 \le y \le 3$.

## Hint

Solve the equation for $x$ as a function of $y$, differentiate, and simplify $1 + \left(\frac{dx}{dy}\right)^2$. It becomes a perfect square.

## Solution

Solve for $x$,

$$x = \frac{15 + y^8}{30y^3} = \frac{y^5}{30} + \frac{1}{2y^3}.$$

Differentiate,

$$\frac{dx}{dy} = \frac{y^4}{6} - \frac{3}{2y^4}.$$

Then

$$1 + \left(\frac{dx}{dy}\right)^2 = 1 + \frac{y^8}{36} - \frac{1}{2} + \frac{9}{4y^8} = \frac{y^8}{36} + \frac{1}{2} + \frac{9}{4y^8} = \left(\frac{y^4}{6} + \frac{3}{2y^4}\right)^2.$$

Since $y > 0$, $ds = \left(\frac{y^4}{6} + \frac{3}{2y^4}\right)dy$ and

$$L = \int_{1}^{3}\left(\frac{y^4}{6} + \frac{3}{2}y^{-4}\right)dy = \left[\frac{y^5}{30} - \frac{1}{2y^3}\right]_{1}^{3}.$$

At $y = 3$ the value is $\frac{81}{10} - \frac{1}{54} = \frac{1091}{135}$, and at $y = 1$ it is $\frac{1}{30} - \frac{1}{2} = -\frac{7}{15}$. Subtracting,

$$L = \frac{1091}{135} + \frac{7}{15} = \frac{1091 + 63}{135} = \frac{1154}{135}.$$

The arc length is $\boxed{\frac{1154}{135}} \approx 8.548$.
