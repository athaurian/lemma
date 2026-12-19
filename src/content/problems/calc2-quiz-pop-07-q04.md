---
id: "calc2-quiz-pop-07-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 7 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-07"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-07-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 7.pdf (p. 2)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The formulas are embedded as images in the PDF and were read from 400 dpi renders of the source page."
  - "The paper prints no point weights and no answer key. The solutions are self-derived and cross-checked with a SymPy script."
  - "The source prints no figure. Both sketches are monochrome TikZ redrawings built from the computed table of values."
---

## Problem

Untuk soal nomor 4 dan 5, mahasiswa yang memiliki NPM dengan digit ke-9 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-9 genap mengerjakan bagian b.

4. Gambarkanlah kurva dari persamaan polar berikut ini secara manual. Gambar dibuat dengan mengkonstruksi terlebih dahulu tabel nilai dan, apabila perlu, dapat juga dibantu dengan memanfaatkan kesimetrian kurva tersebut.

**(a)** $r^{2} = 16\sin(2\theta)$

**(b)** $r^{2} = 4\cos(2\theta)$

## Hint

Find the angles where the right side is non-negative, since $r^{2} \ge 0$. Fill a table of $\theta$ against $r^{2}$ and $r$, plot the points, and use a symmetry of $r^{2}$ to complete each loop.

## Solution

**Part (a).** The curve $r^{2} = 16\sin(2\theta)$ exists only where $\sin(2\theta) \ge 0$, that is $0 \le \theta \le \frac{\pi}{2}$ or $\pi \le \theta \le \frac{3\pi}{2}$. It has one loop in the first quadrant and one in the third.

Symmetry: $r^{2}\left(\frac{\pi}{2}-\theta\right) = 16\sin(\pi-2\theta) = 16\sin(2\theta) = r^{2}(\theta)$, so the curve is symmetric about the line $\theta = \frac{\pi}{4}$, and $r^{2}(\theta+\pi) = r^{2}(\theta)$ makes it symmetric about the pole. It is not symmetric about the polar axis, because $r^{2}(-\theta) = -r^{2}(\theta)$.

Table of values on $0 \le \theta \le \frac{\pi}{4}$:

| $\theta$ | $0$ | $\frac{\pi}{12}$ | $\frac{\pi}{8}$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ |
| --- | --- | --- | --- | --- | --- |
| $r^{2}$ | $0$ | $8$ | $8\sqrt{2}$ | $8\sqrt{3}$ | $16$ |
| $r$ | $0$ | $2.83$ | $3.36$ | $3.72$ | $4$ |

The maximum radius is $r = 4$ at $\theta = \frac{\pi}{4}$. Plot the points $(r,\theta)$ from the table, reflect them in the line $\theta = \frac{\pi}{4}$ to close the first loop, and repeat the same loop in the third quadrant (Figure 1).

![Lemniscate r^2 = 16 sin(2 theta) with loops in the first and third quadrants](/diagrams/calc2-quiz-pop-07-q04-fig1.svg)

**Part (b).** The curve $r^{2} = 4\cos(2\theta)$ exists where $\cos(2\theta) \ge 0$, that is $-\frac{\pi}{4} \le \theta \le \frac{\pi}{4}$ or $\frac{3\pi}{4} \le \theta \le \frac{5\pi}{4}$. Both loops lie along the polar axis.

Symmetry: $r^{2}(-\theta) = 4\cos(-2\theta) = r^{2}(\theta)$ (polar axis), $r^{2}(\pi-\theta) = 4\cos(2\pi-2\theta) = r^{2}(\theta)$ (line $\theta = \frac{\pi}{2}$), and $r^{2}(\theta+\pi) = r^{2}(\theta)$ (pole).

Table of values on $0 \le \theta \le \frac{\pi}{4}$:

| $\theta$ | $0$ | $\frac{\pi}{12}$ | $\frac{\pi}{8}$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ |
| --- | --- | --- | --- | --- | --- |
| $r^{2}$ | $4$ | $2\sqrt{3}$ | $2\sqrt{2}$ | $2$ | $0$ |
| $r$ | $2$ | $1.86$ | $1.68$ | $1.41$ | $0$ |

The maximum radius is $r = 2$ at $\theta = 0$ and $\theta = \pi$. Plot the table, reflect in the polar axis to fill the right loop, and mirror through the pole for the left loop (Figure 2).

![Lemniscate r^2 = 4 cos(2 theta) with loops along the polar axis](/diagrams/calc2-quiz-pop-07-q04-fig2.svg)
