---
id: "calc1-worksheet-12-q02"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 12 Kalkulus 1 (MVT & Aplikasi Integral)"
paper_slug: "calc1-worksheet-12"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-12-q02.py"
source_files:
  - "calc_01/worksheets/worksheet_12_reg.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

2. Kecepatan sebuah objek (meter/detik) yang bergerak di rute garis lurus pada interval waktu $[0, 6]$ mengikuti rumus $v(t) = t^2 + 3t$. Tentukan kecepatan rata-rata objek pada interval waktu yang diberikan dan juga kapan kecepatan objek mencapai kecepatan rata-rata tersebut.

## Hint

The average velocity on $[0,6]$ is $\frac{1}{6-0}\int_0^6 v(t)\,dt$. After computing it, solve $v(t) = \bar v$ for $t$ and keep the solution in $[0,6]$.

## Solution

The average velocity is

$$\bar v = \frac{1}{6-0}\int_0^6 (t^2 + 3t)\,dt = \frac16\left[\frac{t^3}{3} + \frac{3t^2}{2}\right]_0^6 = \frac16\left(72 + 54\right) = \frac{126}{6} = \boxed{21}\ \text{m/s}.$$

The instantaneous velocity equals the average when

$$t^2 + 3t = 21 \quad\Longleftrightarrow\quad t^2 + 3t - 21 = 0 \quad\Longleftrightarrow\quad t = \frac{-3 \pm \sqrt{93}}{2}.$$

Only $t = \boxed{\dfrac{-3 + \sqrt{93}}{2}} \approx 3.32$ s lies in $[0,6]$.
