---
id: "alin-ik22-lk-05-q05"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 5
question_label: "5"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-05-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan ruang hasil kali dalam $C[-1, 1]$,

a. Berikan contoh hasil kali dalam pada ruang vektor $C[-1, 1]$

b. Berikan contoh sebuah vektor di $C[-1, 1]$ dan hitunglah norm-nya berdasarkan hasil kali dalam di (a).

c. Berikan contoh dua buah vektor di $C[-1, 1]$ dan hitunglah jarak antara kedua vektor tersebut berdasarkan hasil kali dalam di (a).

d. Berikan contoh dua buah vektor di $C[-1, 1]$ yang ortogonal berdasarkan hasil kali dalam di (a).

## Hint

The standard inner product on continuous functions is the integral of the product. Use the antiderivatives of powers of $x$ to get exact numbers.

## Solution

a. $\langle f, g \rangle = \displaystyle\int_{-1}^{1} f(x)g(x)\,dx$ is an inner product on $C[-1, 1]$. Positivity holds because $\int f^2 \ge 0$ and the integral of a nonnegative continuous function is zero only when the function is zero. The integral is symmetric and linear in each argument.

b. Take $f(x) = x$. Then
$$\|f\| = \sqrt{\int_{-1}^{1} x^2\,dx} = \sqrt{\left[ \frac{x^3}{3} \right]_{-1}^{1}} = \sqrt{\frac{2}{3}} = \frac{\sqrt{6}}{3}.$$

c. Take $f(x) = 1$ and $g(x) = x$. Then
$$d(f, g) = \|f - g\| = \sqrt{\int_{-1}^{1} (1 - x)^2\,dx} = \sqrt{\int_{-1}^{1} (1 - 2x + x^2)\,dx} = \sqrt{2 + \frac{2}{3}} = \sqrt{\frac{8}{3}} = \frac{2\sqrt{6}}{3}.$$

d. Take $f(x) = x$ and $g(x) = x^2$. Then
$$\langle f, g \rangle = \int_{-1}^{1} x^3\,dx = \left[ \frac{x^4}{4} \right]_{-1}^{1} = 0,$$
so the two functions are orthogonal.