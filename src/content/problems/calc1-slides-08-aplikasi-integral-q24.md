---
id: calc1-slides-08-aplikasi-integral-q24
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 24
question_label: '3'
points: null
language: id
topics:
- integral-applications
- integration-techniques
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q24.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The x-limits 0 <= x <= 1/2 together with x = y^2/2 and y positive give y in [0, 1].
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-aplikasi-integral-q12
---

## Problem

Hitung panjang kurva $x = \frac{1}{2}y^2$ untuk $0 \le x \le \frac{1}{2}$. Asumsikan $y$ bernilai positif.

## Hint

With $y \ge 0$, the x-limits mean $0 \le y \le 1$. Integrate $\sqrt{1 + y^2}$ with respect to $y$.

## Solution

From $x = \frac{y^2}{2}$ and $y \ge 0$, the limits $0 \le x \le \frac{1}{2}$ correspond to $0 \le y \le 1$. Here $\frac{dx}{dy} = y$, so

$$L = \int_{0}^{1}\sqrt{1 + y^2}\,dy.$$

Using the standard antiderivative,

$$\int\sqrt{1 + y^2}\,dy = \frac{y}{2}\sqrt{1 + y^2} + \frac{1}{2}\ln\left(y + \sqrt{1 + y^2}\right),$$

we obtain

$$L = \left[\frac{y}{2}\sqrt{1 + y^2} + \frac{1}{2}\ln\left(y + \sqrt{1 + y^2}\right)\right]_{0}^{1} = \frac{\sqrt{2}}{2} + \frac{\ln\left(1 + \sqrt{2}\right)}{2}.$$

The arc length is $\boxed{\frac{\sqrt{2} + \ln(1 + \sqrt{2})}{2}} \approx 1.148$ units.
