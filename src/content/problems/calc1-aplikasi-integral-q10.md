---
id: calc1-aplikasi-integral-q10
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-aplikasi-integral
question_number: 10
question_label: '1'
points: null
language: id
topics:
- integral-applications
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q10.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 32, of slide page 32 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q25
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q25
- calc1-slides-08-aplikasi-integral-q23
- calc1-slides-08-aplikasi-integral-q22
- calc1-aplikasi-integral-q13
- calc1-aplikasi-integral-q11
---

## Problem

1. Hitung panjang kurva $y = \ln(\sec(x))$ untuk $0 \le x \le \frac{\pi}{4}$.

## Hint

Differentiate $y$ and simplify $1 + (y')^2$. On this interval the square root reduces to a single trigonometric function.

## Solution

Differentiate,

$$y' = \frac{1}{\sec x}\cdot\sec x\tan x = \tan x.$$

Then

$$1 + (y')^2 = 1 + \tan^2 x = \sec^2 x.$$

On $[0, \pi/4]$ we have $\sec x > 0$, so $ds = \sec x\,dx$ and

$$L = \int_{0}^{\pi/4}\sec x\,dx = \left[\ln\left|\sec x + \tan x\right|\right]_{0}^{\pi/4} = \ln\left(\sqrt{2} + 1\right) - \ln(1) = \ln\left(1 + \sqrt{2}\right).$$

The arc length is $\boxed{\ln(1 + \sqrt{2})} \approx 0.8814$.
