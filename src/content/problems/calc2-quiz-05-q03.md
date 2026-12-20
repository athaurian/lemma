---
id: "calc2-quiz-05-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 5 Kalkulus 2 - Sistem Koordinat Polar (Paket A dan B)"
paper_slug: "calc2-quiz-05"
question_number: 3
question_label: "A-3"
points: 35
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 5)"
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 6)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 5)"
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 6)"
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Academic year and term are not printed on the sheet, which is dated 17 April 2026."
  - "Final answers were cross-checked with SymPy."
  - "The official sketch was redrawn as monochrome TikZ (pipeline/diagrams_src/calc2-quiz-05-q03-fig1.tex), compiled to SVG, and compared against the source crop."
---

## Problem

3. [35 poin] Diberikan dua kurva dalam dalam koordinat polar

$$r = 2 \qquad \text{dan} \qquad r = 1+\cos\theta$$

a. Sketsa dari kedua kurva tersebut

b. Tentukan luas daerah yang berada di dalam kedua kurva tersebut

## Hint

Since $0 \le 1+\cos\theta \le 2$, the cardioid lies inside the circle $r = 2$, so the region inside both curves is the interior of the cardioid. Use $A = \frac{1}{2}\int_{0}^{2\pi} r^{2}\,d\theta$ and $\cos^{2}\theta = \frac{1+\cos 2\theta}{2}$.

## Solution

Since $0 \le 1+\cos\theta \le 2$ for every $\theta$, the cardioid lies entirely inside the circle $r = 2$. The region inside both curves is the interior of the cardioid:

$$A = \frac{1}{2}\int_{0}^{2\pi}(1+\cos\theta)^{2}\,d\theta = \frac{1}{2}\int_{0}^{2\pi}\left(1+2\cos\theta+\cos^{2}\theta\right)d\theta.$$

$$\int_{0}^{2\pi} 1\,d\theta = 2\pi, \qquad \int_{0}^{2\pi} 2\cos\theta\,d\theta = 0, \qquad \int_{0}^{2\pi}\cos^{2}\theta\,d\theta = \int_{0}^{2\pi}\frac{1+\cos 2\theta}{2}\,d\theta = \pi,$$

so

$$A = \frac{1}{2}(2\pi+0+\pi) = \frac{3\pi}{2}.$$

![Circle of radius 2 and cardioid r = 1 + cos theta, with the cardioid inside the circle](/diagrams/calc2-quiz-05-q03-fig1.svg)

## Rubric Notes

Official solution (from the source PDF, math in KaTeX):

**a. Sketsa**

Sketsa (lihat diagram pada bagian Solution).

**b.** Daerah yang diambil adalah daerah yang merupakan irisan dari kedua kurva, sehingga perlu diketahui terlebih dahulu kapan masing-masing kurva menjadi batas luar/dalam

Karena $1+\cos\theta \le 2$, untuk semua $\theta$,

Maka kurva $r = 1+\cos\theta$ selalu berada di dalam lingkaran $r = 2$, sehingga daerah irisan adalah seluruh area cardioid

Menghitung luas kurva polar

$$A = \frac{1}{2}\int_{a}^{b} r^{2}\,d\theta$$

$$A = \frac{1}{2}\int_{0}^{2\pi}(1+\cos\theta)^{2}\,d\theta$$

$$A = \frac{1}{2}\int_{0}^{2\pi} 1+2\cos\theta+\cos^{2}\theta\,d\theta$$

Integralkan masing masing bagian 1 per 1

$$\int_{0}^{2\pi} 1\,d\theta = 2\pi$$

$$\int_{0}^{2\pi} 2\cos\theta\,d\theta = 0$$

$$\int_{0}^{2\pi}\cos^{2}\theta\,d\theta = \int_{0}^{2\pi}\frac{\cos 2\theta+1}{2}\,d\theta = \frac{1}{4}\int_{0}^{2\pi}\cos 2\theta+1\,d(2\theta) = \pi$$

Gabungkan ketiganya didapat

$$A = \frac{1}{2}\int_{0}^{2\pi} 1+2\cos\theta+\cos^{2}\theta\,d\theta = \frac{1}{2}\cdot(2\pi+0+\pi) = \frac{3\pi}{2}$$

$$A = \frac{3\pi}{2}$$
