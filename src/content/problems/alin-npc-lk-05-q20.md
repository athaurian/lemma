---
id: "alin-npc-lk-05-q20"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 3
question_label: "B3"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-05-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan RHKD $P^{2}$ yang dilengkapi oleh hasil kali dalam:

$$\langle \boldsymbol{p}, \boldsymbol{q} \rangle = \int_{a}^{b} f(x)g(x)\,dx$$

$\boldsymbol{p} = f(x)$ dan $\boldsymbol{q} = g(x)$ di dalam $P^{2}$ pada interval $[a,b]$. Hitunglah panjang dari $\boldsymbol{a} = 7 + 3x + 3x^{2}$ di interval $[-1,1]$.

## Hint

The length of a polynomial is $\|p\| = \sqrt{\langle p,p \rangle} = \sqrt{\int_{-1}^{1} p(x)^{2}\,dx}$. Expand the square and integrate term by term.

## Solution

By definition,
$$\|\boldsymbol{a}\|^{2} = \langle \boldsymbol{a}, \boldsymbol{a} \rangle = \int_{-1}^{1} (7 + 3x + 3x^{2})^{2}\,dx.$$
Expand the square:
$$(7 + 3x + 3x^{2})^{2} = 49 + 42x + 51x^{2} + 18x^{3} + 9x^{4}.$$
The odd powers integrate to 0 over the symmetric interval $[-1,1]$, so
$$\|\boldsymbol{a}\|^{2} = \int_{-1}^{1} 49\,dx + \int_{-1}^{1} 51x^{2}\,dx + \int_{-1}^{1} 9x^{4}\,dx = 98 + 51\cdot\frac{2}{3} + 9\cdot\frac{2}{5} = 98 + 34 + \frac{18}{5} = \frac{678}{5}.$$
Therefore
$$\|\boldsymbol{a}\| = \sqrt{\frac{678}{5}} = \frac{\sqrt{3390}}{5} \approx 11.645.$$
