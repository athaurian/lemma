---
id: "alin-npc-lk-03-q04"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 4
question_label: "B4"
points: 8
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-03-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan ruang hasil kali dalam $P^2$ yang dilengkapi oleh hasil kali dalam:

$$\langle p, q \rangle = \int_a^b f(x)g(x)\,dx$$

$p = f(x)$ dan $q = g(x)$ di dalam $P^2$ pada interval $[a, b]$.

a. (4 poin) Hitunglah panjang dari $a = 2 + x + 5x^2$ pada interval $[-1, 1]$.

b. (4 poin) Diberikan $p = 1$ dan $q = x^2$, tentukan nilai sudut antara dua vektor yang dibentuk antara $p$ dan $q$ pada interval $[-1, 1]$!

## Hint

The norm comes from $\|p\| = \sqrt{\langle p, p \rangle}$, and the angle from $\cos\theta = \langle p, q \rangle / (\|p\|\|q\|)$.

## Solution

a. The polynomial is $a(x) = 2 + x + 5x^2$. First expand the square:

$$(2 + x + 5x^2)^2 = 4 + 4x + 21x^2 + 10x^3 + 25x^4.$$

Then integrate over $[-1, 1]$:

$$\|a\|^2 = \int_{-1}^{1} (4 + 4x + 21x^2 + 10x^3 + 25x^4)\,dx = \left[ 4x + 2x^2 + 7x^3 + \frac{5}{2}x^4 + 5x^5 \right]_{-1}^{1}.$$

The odd powers cancel between the two endpoints, so

$$\|a\|^2 = 2\left(4 + 7 + 5\right) = 32, \qquad \|a\| = \sqrt{32} = 4\sqrt{2} \approx 5.6569.$$

b. For $p = 1$ and $q = x^2$ on $[-1, 1]$:

$$\langle p, q \rangle = \int_{-1}^{1} x^2\,dx = \frac{2}{3}, \qquad \|p\|^2 = \int_{-1}^{1} 1\,dx = 2, \qquad \|q\|^2 = \int_{-1}^{1} x^4\,dx = \frac{2}{5}.$$

Hence $\|p\| = \sqrt{2}$ and $\|q\| = \sqrt{2/5}$, and

$$\cos\theta = \frac{\langle p, q \rangle}{\|p\|\|q\|} = \frac{2/3}{\sqrt{2} \cdot \sqrt{2/5}} = \frac{2/3}{2/\sqrt{5}} = \frac{\sqrt{5}}{3} \approx 0.7454.$$

Therefore $\theta = \arccos(\sqrt{5}/3) \approx 0.7297$ rad, or about $41.81^{\circ}$.
