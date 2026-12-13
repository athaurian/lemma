---
id: "calc1-uas-2025-q07"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2025/2026)"
paper_slug: "calc1-uas-2025"
question_number: 7
question_label: "7"
points: 5
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2025-q07.py"
source_files:
  - "calc_01/exams/uas-2025/uas_2025_official.pdf (p. 13)"
  - "calc_01/exams/uas-2025/uas_2025_soal.pdf (p. 13)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The official paper prints a doubled plus sign before sin^99(x). The transcription normalizes it to a single plus."
---

## Problem

Hitung integral tentu berikut ini.

$$\int_{-\pi}^{\pi} \left(5 + \sin(x) + \sin^3(x) + \sin^5(x) + \sin^7(x) + \cdots + \sin^{99}(x)\right)dx$$

## Hint

The interval is symmetric about $0$ and every power of $\sin$ in the sum is odd. Recall that the integral of an odd function over $[-\pi,\pi]$ is zero.

## Solution

Every sine term has an odd power, and $\sin^{2k+1}(-x) = -\sin^{2k+1}(x)$, so each term is an odd function. Its integral over the symmetric interval vanishes:

$$\int_{-\pi}^{\pi}\sin^{2k+1}(x)\,dx = 0 \qquad (k = 0, 1, \dots, 49).$$

Only the constant term contributes:

$$\int_{-\pi}^{\pi} 5\,dx = 5\cdot 2\pi = 10\pi.$$

The value of the integral is $\boxed{10\pi} \approx 31.416$.
