---
id: "calc2-quiz-pop-08-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 8 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-08"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-08-q04.py"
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

**4. Tentukanlah bidang singgung (tangent plane) dari fungsi $f$ pada titik $\mathbf{P}_0$ yang diberikan di bawah ini.**

**a.** $f(x,y) = x^3 \sin(y) + \dfrac{\cos(2y)}{x}$, $\mathbf{P}_0 = \left(\dfrac12, \pi\right)$

**b.** $f(x,y) = \dfrac{\cot(3y/4)}{2x} + x^2 \tan(3y)$, $\mathbf{P}_0 = \left(1, \dfrac{\pi}{3}\right)$

## Hint

The tangent plane at $\mathbf{P}_0 = (x_0,y_0)$ is $z = f(x_0,y_0) + f_x(x_0,y_0)(x - x_0) + f_y(x_0,y_0)(y - y_0)$. Evaluate the function and both partial derivatives at the point first.

## Solution

**Part a.** Write $f(x,y) = x^3\sin y + x^{-1}\cos(2y)$. Then

$$f_x = 3x^2\sin y - \frac{\cos(2y)}{x^2}, \qquad f_y = x^3\cos y - \frac{2\sin(2y)}{x}.$$

At $\left(\frac12, \pi\right)$ we have $\sin\pi = 0$, $\cos\pi = -1$, $\cos(2\pi) = 1$ and $\sin(2\pi) = 0$, so

$$f\left(\tfrac12,\pi\right) = 0 + \frac{1}{1/2} = 2, \qquad f_x\left(\tfrac12,\pi\right) = 0 - \frac{1}{1/4} = -4, \qquad f_y\left(\tfrac12,\pi\right) = \frac{1}{8}(-1) - 0 = -\frac18.$$

Hence the tangent plane is

$$z = 2 - 4\left(x - \frac12\right) - \frac18(y - \pi),$$

or, simplified, $z = 4 - 4x - \frac{y - \pi}{8}$.

**Part b.** Here

$$f_x = -\frac{\cot(3y/4)}{2x^2} + 2x\tan(3y), \qquad f_y = \frac{1}{2x}\left(-\csc^2\left(\frac{3y}{4}\right)\right)\frac34 + 3x^2\sec^2(3y).$$

At $\left(1, \frac{\pi}{3}\right)$ we have $\frac{3y}{4} = \frac{\pi}{4}$ and $3y = \pi$, so $\cot\frac{\pi}{4} = 1$, $\csc^2\frac{\pi}{4} = 2$, $\tan\pi = 0$ and $\sec^2\pi = 1$. Therefore

$$f\left(1,\tfrac{\pi}{3}\right) = \frac12 + 0 = \frac12, \qquad f_x\left(1,\tfrac{\pi}{3}\right) = -\frac12 + 0 = -\frac12, \qquad f_y\left(1,\tfrac{\pi}{3}\right) = \frac12(-2)\frac34 + 3 = \frac94.$$

Hence

$$z = \frac12 - \frac12(x - 1) + \frac94\left(y - \frac{\pi}{3}\right).$$
