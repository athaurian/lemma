---
id: "calc2-quiz-pop-08-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 8 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-08"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-08-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 8.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover lines 'Kalkulus 2, Genap 2022/2023' and 'Jumat, 5 Mei 2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
---

## Problem

Untuk soal nomor 1 - 3 mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

**3. Tentukanlah turunan berarah dari fungsi $f$ pada titik $\mathbf{P}_0$ dengan arah $\mathbf{w}$ yang diberikan di bawah ini.**

**a.** $f(x,y) = x^2 \ln(y) + xy^2$, $\mathbf{P}_0 = (-1, 2)$, $\mathbf{w} = \mathbf{i} + \mathbf{j}$

**b.** $f(x,y) = \frac{x}{y^2} + x^3 e^{2y}$, $\mathbf{P}_0 = (2, -1)$, $\mathbf{w} = \mathbf{i} - \mathbf{j}$

## Hint

The directional derivative in the direction of $\mathbf{w}$ is the gradient dotted with the unit vector: $D_{\mathbf{w}}f(\mathbf{P}_0) = \nabla f(\mathbf{P}_0)\cdot \dfrac{\mathbf{w}}{\|\mathbf{w}\|}$.

## Solution

**Part a.** With $f(x,y) = x^2\ln y + xy^2$,

$$\nabla f = \left(2x\ln y + y^2,\ \frac{x^2}{y} + 2xy\right),$$

so

$$\nabla f(-1,2) = \left(-2\ln 2 + 4,\ \frac{1}{2} - 4\right) = \left(4 - 2\ln 2,\ -\frac{7}{2}\right).$$

Since $\mathbf{w} = (1,1)$ has $\|\mathbf{w}\| = \sqrt2$, the unit direction is $\frac{1}{\sqrt2}(1,1)$, and

$$D_{\mathbf{w}}f(-1,2) = \left(4 - 2\ln 2\right)\frac{1}{\sqrt2} + \left(-\frac{7}{2}\right)\frac{1}{\sqrt2} = \frac{\frac12 - 2\ln 2}{\sqrt2}.$$

**Part b.** With $f(x,y) = \dfrac{x}{y^2} + x^3e^{2y}$,

$$\nabla f = \left(\frac{1}{y^2} + 3x^2e^{2y},\ -\frac{2x}{y^3} + 2x^3e^{2y}\right),$$

so at $\mathbf{P}_0 = (2,-1)$,

$$\nabla f(2,-1) = \left(1 + 12e^{-2},\ 4 + 16e^{-2}\right).$$

Since $\|\mathbf{w}\| = \sqrt2$ for $\mathbf{w} = (1,-1)$,

$$D_{\mathbf{w}}f(2,-1) = \frac{(1 + 12e^{-2}) - (4 + 16e^{-2})}{\sqrt2} = \frac{-3 - 4e^{-2}}{\sqrt2}.$$
