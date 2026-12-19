---
id: "calc2-quiz-pop-08-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 8 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-08"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-08-q05.py"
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

Untuk soal nomor 4 dan 5, mahasiswa yang memiliki NPM dengan digit ke-9 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-9 genap mengerjakan bagian b.

**5. Tentukanlah $dw/dt$ dari fungsi berikut.**

**a.** $w = xe^{\sqrt{y}/z}$, $x = \sqrt{t}$, $y = t\ln t$, $z = \sin t^2$

**b.** $w = xe^{y/\sqrt{z}}$, $x = \sqrt[3]{t}$, $y = \dfrac{\ln t}{t}$, $z = \cos t^2$

## Hint

Use the chain rule for $w = w(x,y,z)$ with $x,y,z$ functions of $t$: $\dfrac{dw}{dt} = \dfrac{\partial w}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial w}{\partial y}\dfrac{dy}{dt} + \dfrac{\partial w}{\partial z}\dfrac{dz}{dt}$.

## Solution

**Part a.** The partial derivatives of $w = xe^{\sqrt y/z}$ are

$$w_x = e^{\sqrt y/z}, \qquad w_y = \frac{x e^{\sqrt y/z}}{2\sqrt y\, z}, \qquad w_z = -\frac{x\sqrt y\, e^{\sqrt y/z}}{z^2},$$

and the inner derivatives are

$$x' = \frac{1}{2\sqrt t}, \qquad y' = \ln t + 1, \qquad z' = 2t\cos t^2.$$

Therefore

$$\frac{dw}{dt} = e^{\sqrt y/z}\left(\frac{1}{2\sqrt t} + \frac{x(\ln t + 1)}{2\sqrt y\, z} - \frac{2tx\sqrt y\cos t^2}{z^2}\right),$$

evaluated at $x = \sqrt t$, $y = t\ln t$, $z = \sin t^2$, on the domain $t > 1$ with $\sin t^2 \neq 0$.

**Part b.** For $w = xe^{y/\sqrt z}$,

$$w_x = e^{y/\sqrt z}, \qquad w_y = \frac{x e^{y/\sqrt z}}{\sqrt z}, \qquad w_z = -\frac{xy\, e^{y/\sqrt z}}{2z^{3/2}},$$

and

$$x' = \frac13 t^{-2/3}, \qquad y' = \frac{1 - \ln t}{t^2}, \qquad z' = -2t\sin t^2.$$

Therefore

$$\frac{dw}{dt} = e^{y/\sqrt z}\left(\frac{1}{3t^{2/3}} + \frac{x(1 - \ln t)}{t^2\sqrt z} + \frac{xyt\sin t^2}{z^{3/2}}\right),$$

evaluated at $x = \sqrt[3]{t}$, $y = \frac{\ln t}{t}$, $z = \cos t^2$, on the domain $t > 0$ with $\cos t^2 > 0$.
