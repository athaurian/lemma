---
id: calc1-aplikasi-integral-q12
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-aplikasi-integral
question_number: 12
question_label: '3'
points: null
language: id
topics:
- integral-applications
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q12.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 32, of slide page 32 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- The x-limits 0 <= x <= 1/2 together with x = y^2/2 and y positive give y in [0, 1].
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q24
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q24
---

## Problem

3. Hitung panjang kurva $x = \frac{1}{2}y^2$ untuk $0 \le x \le \frac{1}{2}$. Asumsikan $y$ bernilai positif.

## Hint

Convert the x-range into a y-range using $x = \frac{1}{2}y^2$ and $y \ge 0$, then use the arc-length formula for a curve given as $x$ in terms of $y$.

## Solution

With $y \ge 0$ and $0 \le x = \frac{1}{2}y^2 \le \frac{1}{2}$, the parameter runs over $0 \le y \le 1$. Differentiate,

$$\frac{dx}{dy} = y, \qquad 1 + \left(\frac{dx}{dy}\right)^2 = 1 + y^2.$$

Then

$$L = \int_{0}^{1}\sqrt{1 + y^2}\,dy = \left[\frac{1}{2}\left(y\sqrt{1 + y^2} + \ln\left(y + \sqrt{1 + y^2}\right)\right)\right]_{0}^{1} = \frac{1}{2}\left(\sqrt{2} + \ln\left(1 + \sqrt{2}\right)\right).$$

The arc length is $\boxed{\frac{\sqrt{2} + \ln(1 + \sqrt{2})}{2}} \approx 1.1478$.
