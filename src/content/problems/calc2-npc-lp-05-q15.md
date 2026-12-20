---
id: "calc2-npc-lp-05-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini.

$$\sum_{n=3}^{\infty} \frac{4n\cos(n\pi)}{2n^{2}+1}$$

## Hint

Use $\cos(n\pi) = (-1)^n$ to write the series as an alternating series, then test $b_n = \frac{4n}{2n^2+1}$.

## Solution

Since $\cos(n\pi) = (-1)^n$, the series is

$$\sum_{n=3}^{\infty} (-1)^{n} \frac{4n}{2n^{2}+1}.$$

Set $b_n = \frac{4n}{2n^{2}+1}$. Then $b_n > 0$, $b_n \to 0$, and

$$\frac{d}{dn}\left(\frac{4n}{2n^2+1}\right) = \frac{4(2n^2+1) - 16n^2}{(2n^2+1)^2} = \frac{4-8n^2}{(2n^2+1)^2} < 0$$

for $n \ge 1$, so $b_n$ is decreasing. By the alternating series test the series converges.

For absolute convergence, $2n^2+1 \le 3n^2$ for $n \ge 1$, so

$$\frac{4n}{2n^{2}+1} \ge \frac{4n}{3n^{2}} = \frac{4}{3n},$$

and the harmonic series diverges. Hence the absolute series diverges.

Therefore the series converges conditionally.
