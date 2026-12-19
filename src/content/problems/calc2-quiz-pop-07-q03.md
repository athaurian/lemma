---
id: "calc2-quiz-pop-07-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 7 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-07"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-07-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 7.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The formulas are embedded as images in the PDF and were read from 400 dpi renders of the source page."
  - "The paper prints no point weights and no answer key. The solutions are self-derived and cross-checked with a SymPy script."
---

## Problem

Untuk soal nomor 1 - 3 mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

3. Periksalah kesimetrian kurva di bawah ini.

**(a)** $r = 3\cos(4\theta)$

**(b)** $r = 5\sin(4\theta)$

## Hint

For a polar curve $r = f(\theta)$ test the three standard reflections. Polar axis: replace $\theta$ by $-\theta$, or $r$ by $-r$ and $\theta$ by $\pi-\theta$. Line $\theta = \frac{\pi}{2}$: replace $\theta$ by $\pi-\theta$, or $r$ by $-r$ and $\theta$ by $-\theta$. Pole: replace $\theta$ by $\theta+\pi$, or $r$ by $-r$. A test passes when the equation returns unchanged.

## Solution

**Part (a).** For $r = 3\cos(4\theta)$:

- Polar axis: $r(-\theta) = 3\cos(-4\theta) = 3\cos(4\theta) = r(\theta)$.
- Line $\theta = \frac{\pi}{2}$: $r(\pi-\theta) = 3\cos(4\pi-4\theta) = 3\cos(4\theta) = r(\theta)$.
- Pole: $r(\theta+\pi) = 3\cos(4\theta+4\pi) = 3\cos(4\theta) = r(\theta)$.

All three tests pass, which means the rose is symmetric about the polar axis, the line $\theta = \frac{\pi}{2}$, and the pole.

**Part (b).** For $r = 5\sin(4\theta)$:

- Polar axis: $r(\pi-\theta) = 5\sin(4\pi-4\theta) = -5\sin(4\theta) = -r(\theta)$. The point $(-r(\theta), \pi-\theta)$ equals $(r(\theta), -\theta)$, the reflection in the polar axis, so the test passes in its negative form.
- Line $\theta = \frac{\pi}{2}$: $r(-\theta) = 5\sin(-4\theta) = -5\sin(4\theta) = -r(\theta)$. The point $(-r(\theta), -\theta)$ equals $(r(\theta), \pi-\theta)$, the reflection in the line $\theta = \frac{\pi}{2}$, which means this test also passes.
- Pole: $r(\theta+\pi) = 5\sin(4\theta+4\pi) = 5\sin(4\theta) = r(\theta)$.

The rose is symmetric about the polar axis, the line $\theta = \frac{\pi}{2}$, and the pole.

Passing a test proves the symmetry, while failing a test does not disprove it, because the curve may still be symmetric through a different representation of the same points.
