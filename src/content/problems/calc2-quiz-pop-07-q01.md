---
id: "calc2-quiz-pop-07-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 7 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-07"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-07-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 7.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The formulas are embedded as images in the PDF and were read from 300 dpi renders of the source page."
  - "The paper prints no point weights and no answer key. The solutions are self-derived and cross-checked with a SymPy script."
  - "The source prints no figure. Both sketches are monochrome TikZ redrawings built from the computed elements."
---

## Problem

Untuk soal nomor 1 - 3 mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

1. Tentukanlah : i) persamaan polar dari persamaan Cartesius di bawah ini, ii) sketsa manual (tidak menggunakan *software*) kurva dari persamaan yang diperoleh dengan mem-*plot* dua buah titik acuan yang diberikan, dan iii) jarak kurva yang dibentuk dari persamaan tersebut dengan titik *pole*.

**(a)** $\frac{x}{2} + \frac{\sqrt{3}y}{2} - 4 = 0$, titik acuan : $(8,0)$ dan $(4,\pi/3)$

**(b)** $\frac{\sqrt{3}x}{2} + \frac{y}{2} - 2 = 0$, titik acuan : $(2,\pi/6)$ dan $(4,\pi/2)$

## Hint

Use $x = r\cos\theta$ and $y = r\sin\theta$, then combine the two trigonometric terms with $a\cos\theta + b\sin\theta = \sqrt{a^{2}+b^{2}}\cos(\theta - \alpha)$. For a line $r\cos(\theta - \alpha) = p$, the distance to the pole is the constant $p$.

## Solution

**Part (a).** Substitute $x = r\cos\theta$ and $y = r\sin\theta$:

$$\frac{r\cos\theta}{2} + \frac{\sqrt{3}\,r\sin\theta}{2} - 4 = 0 \iff r\left(\frac{1}{2}\cos\theta + \frac{\sqrt{3}}{2}\sin\theta\right) = 4.$$

The bracket equals $\cos\left(\theta - \frac{\pi}{3}\right)$, so

$$r\cos\left(\theta - \frac{\pi}{3}\right) = 4 \iff r = 4\sec\left(\theta - \frac{\pi}{3}\right) = \frac{8}{\cos\theta + \sqrt{3}\sin\theta}.$$

Both reference points satisfy it: at $(8,0)$, $8\cos\left(-\frac{\pi}{3}\right) = 8 \cdot \frac{1}{2} = 4$, and at $\left(4,\frac{\pi}{3}\right)$, $4\cos 0 = 4$.

Sketch: this is the straight line $x + \sqrt{3}y = 8$. Plot $(8,0)$ and $\left(4,\frac{\pi}{3}\right) = \left(2,2\sqrt{3}\right)$, then draw the line through them (Figure 1).

![Line x + sqrt(3) y = 8 through the reference points (8,0) and (4, pi/3)](/diagrams/calc2-quiz-pop-07-q01-fig1.svg)

Distance to the pole: the line $r\cos(\theta - \alpha) = p$ has perpendicular distance $p$ from the pole, so here it is $4$. In Cartesian form, $\frac{|0+0-8|}{\sqrt{1+3}} = 4$.

**Part (b).** Substitute $x = r\cos\theta$ and $y = r\sin\theta$:

$$\frac{\sqrt{3}\,r\cos\theta}{2} + \frac{r\sin\theta}{2} - 2 = 0 \iff r\left(\frac{\sqrt{3}}{2}\cos\theta + \frac{1}{2}\sin\theta\right) = 2.$$

The bracket equals $\cos\left(\theta - \frac{\pi}{6}\right)$, so

$$r\cos\left(\theta - \frac{\pi}{6}\right) = 2 \iff r = 2\sec\left(\theta - \frac{\pi}{6}\right) = \frac{4}{\sqrt{3}\cos\theta + \sin\theta}.$$

Both reference points satisfy it: at $\left(2,\frac{\pi}{6}\right)$, $2\cos 0 = 2$, and at $\left(4,\frac{\pi}{2}\right)$, $4\cos\left(\frac{\pi}{2}-\frac{\pi}{6}\right) = 4\cos\frac{\pi}{3} = 2$.

Sketch: the straight line $\sqrt{3}x + y = 4$ through $\left(2,\frac{\pi}{6}\right) = (\sqrt{3},1)$ and $\left(4,\frac{\pi}{2}\right) = (0,4)$ (Figure 2).

![Line sqrt(3) x + y = 4 through the reference points (2, pi/6) and (4, pi/2)](/diagrams/calc2-quiz-pop-07-q01-fig2.svg)

Distance to the pole: $2$. In Cartesian form, $\frac{|0+0-4|}{\sqrt{3+1}} = 2$.
