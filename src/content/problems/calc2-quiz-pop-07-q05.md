---
id: "calc2-quiz-pop-07-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 7 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-07"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-07-q05.py"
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

Untuk soal nomor 4 dan 5, mahasiswa yang memiliki NPM dengan digit ke-9 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-9 genap mengerjakan bagian b.

5. Tentukanlah luas daerah yang berada di dalam kurva berikut.

**(a)** $r = 3 - 2\cos(\theta)$

**(b)** $r = 2 - 2\sin(\theta)$

## Hint

The area enclosed by a polar curve is $A = \frac{1}{2}\int_{\alpha}^{\beta} r^{2}\,d\theta$ over one full trace. Expand the square and use $\cos^{2}\theta = \frac{1+\cos 2\theta}{2}$ (or the sine version).

## Solution

**Part (a).** Since $3 - 2\cos\theta \ge 1 > 0$, the limaçon $r = 3-2\cos\theta$ is traced exactly once for $0 \le \theta \le 2\pi$, so the enclosed area is

$$A = \frac{1}{2}\int_{0}^{2\pi}(3-2\cos\theta)^{2}\,d\theta = \frac{1}{2}\int_{0}^{2\pi}\left(9-12\cos\theta+4\cos^{2}\theta\right)d\theta.$$

With $\int_{0}^{2\pi}9\,d\theta = 18\pi$, $\int_{0}^{2\pi}\cos\theta\,d\theta = 0$ and

$$\int_{0}^{2\pi}\cos^{2}\theta\,d\theta = \int_{0}^{2\pi}\frac{1+\cos 2\theta}{2}\,d\theta = \pi,$$

the area is

$$A = \frac{1}{2}\left(18\pi + 4\pi\right) = 11\pi.$$

**Part (b).** Since $2 - 2\sin\theta \ge 0$, the cardioid $r = 2-2\sin\theta$ is traced exactly once for $0 \le \theta \le 2\pi$, so

$$A = \frac{1}{2}\int_{0}^{2\pi}(2-2\sin\theta)^{2}\,d\theta = \frac{1}{2}\int_{0}^{2\pi}\left(4-8\sin\theta+4\sin^{2}\theta\right)d\theta.$$

With $\int_{0}^{2\pi}4\,d\theta = 8\pi$, $\int_{0}^{2\pi}\sin\theta\,d\theta = 0$ and $\int_{0}^{2\pi}\sin^{2}\theta\,d\theta = \pi$,

$$A = \frac{1}{2}\left(8\pi + 4\pi\right) = 6\pi.$$
