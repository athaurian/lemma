---
id: "calc2-slides-05-infinite-series-q26"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series"
paper_slug: "calc2-slides-05-infinite-series"
question_number: 26
question_label: "Example 7 (Section 9.8)"
points: null
language: "en"
topics:
  - "sequences-and-series"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf (p. 68)"
rubric_files: []
references:
  - kind: "example"
    label: "Example 6"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf"
    page: 68
    excerpt: 'From Example 6, $\sqrt{1+x^4} = 1 + \frac{1}{2}x^4 - \frac{1}{8}x^8 + \frac{1}{16}x^{12} - \frac{5}{128}x^{16} + \cdots$'
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Example 6, cited for the binomial expansion of the integrand, is not included in this slide deck."
---

## Problem

Compute

$$\int_0^{0.4} \sqrt{1+x^4}\,dx$$

to five decimal places.

## Hint

Expand $\sqrt{1+x^4} = (1+x^4)^{1/2}$ with the Binomial Series, then integrate term by term.

## Solution

From the Binomial Series,

$$\sqrt{1+x^4} = 1 + \frac{1}{2}x^4 - \frac{1}{8}x^8 + \frac{1}{16}x^{12} - \frac{5}{128}x^{16} + \cdots$$

Thus

$$\int_0^{0.4} \sqrt{1+x^4}\,dx = \left[ x + \frac{x^5}{10} - \frac{x^9}{72} + \frac{x^{13}}{208} + \cdots \right]_0^{0.4}.$$

At $x = 0.4$ the terms are

$$0.4 + \frac{0.4^5}{10} - \frac{0.4^9}{72} + \frac{0.4^{13}}{208} - \cdots = 0.4 + 0.001024 - 0.00000364 + 0.000000032 - \cdots \approx 0.40102.$$

The terms decrease and alternate in sign after the first, so the error from truncating is smaller than the first omitted term, which is far below $10^{-6}$. Hence

$$\int_0^{0.4} \sqrt{1+x^4}\,dx \approx 0.40102.$$
