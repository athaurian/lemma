---
id: "calc2-quiz-pop-07-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 7 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-07"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-07-q02.py"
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

2. Tentukanlah *eccentricity* dan persamaan *directrix* dari kurva di bawah ini serta sketsakanlah secara manual gambar kurvanya lengkap dengan *directrix*-nya.

**(a)** $r = \frac{2}{2 + \sin(\theta)}$

**(b)** $r = \frac{4}{1 + \cos(\theta)}$

## Hint

Put each equation in the standard form $r = \frac{ed}{1 + e\sin\theta}$ or $r = \frac{ed}{1 + e\cos\theta}$. The coefficient of the trigonometric term is the eccentricity $e$, and the numerator is $ed$, which gives the distance $d$ from the pole to the directrix.

## Solution

**Part (a).** Divide numerator and denominator by $2$:

$$r = \frac{2}{2 + \sin\theta} = \frac{1}{1 + \frac{1}{2}\sin\theta}.$$

Comparing with $r = \frac{ed}{1 + e\sin\theta}$ gives $e = \frac{1}{2}$ and $ed = 1$. Therefore $d = 2$. The directrix is the horizontal line $y = 2$. Since $0 < e < 1$ the curve is an ellipse with one focus at the pole.

To sketch it, the vertices on the vertical axis are at $\theta = \frac{\pi}{2}$, where $r = \frac{1}{1+1/2} = \frac{2}{3}$, and at $\theta = \frac{3\pi}{2}$, where $r = \frac{1}{1-1/2} = 2$. The center is $\left(0,-\frac{2}{3}\right)$, with $a = \frac{4}{3}$, $c = \frac{2}{3}$ and $b = \sqrt{a^{2}-c^{2}} = \frac{2}{\sqrt{3}}$. Draw the ellipse through the vertices $(0,\frac{2}{3})$, $(0,-2)$ and the covertices $\left(\pm\frac{2}{\sqrt{3}},-\frac{2}{3}\right)$, place the focus at $(0,0)$, and draw the directrix $y = 2$ (Figure 1).

![Ellipse r = 2/(2 + sin theta) with focus at the pole and directrix y = 2](/diagrams/calc2-quiz-pop-07-q02-fig1.svg)

**Part (b).** The equation is already in the form $r = \frac{ed}{1 + e\cos\theta}$ with $e = 1$ and $ed = 4$. Therefore $d = 4$. The directrix is the vertical line $x = 4$. Since $e = 1$ the curve is a parabola with focus at the pole and vertex at $(2,0)$, opening to the left.

To sketch it, use $y^{2} = -8(x-2)$, that is $x = 2 - \frac{y^{2}}{8}$. Plot the vertex $(2,0)$ and the points $(0,\pm 4)$, draw the parabola opening left, mark the focus $(0,0)$, and draw the directrix $x = 4$ (Figure 2).

![Parabola r = 4/(1 + cos theta) with focus at the pole and directrix x = 4](/diagrams/calc2-quiz-pop-07-q02-fig2.svg)
