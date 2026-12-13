---
id: calc1-slides-08-aplikasi-integral-q26
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 26
question_label: '5'
points: null
language: id
topics:
- integral-applications
- integration-techniques
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q26.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The exponents y^3 and y^8 were confirmed from the span positions of the raised digits.
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-aplikasi-integral-q14
---

## Problem

Hitung panjang kurva yang dibentuk oleh persamaan $30xy^3 - y^8 = 15$ untuk $1 \le y \le 3$.

## Hint

Solve for $x$ as a function of $y$, differentiate, and simplify $1 + (dx/dy)^2$. It becomes a perfect square.

## Solution

Solve the equation for $x$,

$$x = \frac{15 + y^8}{30y^3} = \frac{y^5}{30} + \frac{1}{2y^3}.$$

Differentiating,

$$\frac{dx}{dy} = \frac{y^4}{6} - \frac{3}{2y^4}.$$

Squaring and adding 1,

$$1 + \left(\frac{dx}{dy}\right)^2 = 1 + \frac{y^8}{36} - \frac{1}{2} + \frac{9}{4y^8} = \frac{y^8}{36} + \frac{1}{2} + \frac{9}{4y^8} = \left(\frac{y^4}{6} + \frac{3}{2y^4}\right)^2.$$

Both terms are positive on $[1, 3]$, so

$$L = \int_{1}^{3}\left(\frac{y^4}{6} + \frac{3}{2y^4}\right)dy = \left[\frac{y^5}{30} - \frac{1}{2y^3}\right]_{1}^{3}.$$

At $y = 3$ the bracket is $\frac{81}{10} - \frac{1}{54}$, and at $y = 1$ it is $\frac{1}{30} - \frac{1}{2}$. Hence

$$L = \frac{81}{10} - \frac{1}{54} - \frac{1}{30} + \frac{1}{2} = \frac{2308}{270} = \boxed{\frac{1154}{135}}.$$

The arc length is $\frac{1154}{135} \approx 8.55$ units.
