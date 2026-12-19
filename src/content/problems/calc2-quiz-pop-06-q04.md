---
id: "calc2-quiz-pop-06-q04"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 6 Kalkulus 2 (2021/2022)"
paper_slug: "calc2-quiz-pop-06"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-06-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 6.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part (a) and part (b). Both are transcribed in this entry, following calc2-quiz-pop-02."
  - "The page header prints 2021/2022 while the date line reads JUMAT, 17 MARET 2023. The academic year is transcribed as printed and the term is Even."
  - "The paper prints no point weights and no answer key. The solutions are self-derived and cross-checked with a SymPy script."
  - "The source prints no figure. Each sketch is a monochrome TikZ redrawing built from the computed elements."
---

## Problem

Untuk setiap nomor soal $n$ hitunglah $d = 10 - (n \bmod 3)$ dan lihat digit ke-$d$ dari NPM Anda. Jika digit ke-$d$ tersebut genap kerjakanlah soal (a), jika ganjil kerjakan soal (b) pada nomor tersebut.

(4) Gunakan rotasi untuk mengeliminasi $xy$ pada persamaan berikut. Gambarkan sketsanya.

(a) $5x^{2} + 6xy + 5y^{2} - 18 = 0$

(b) $5x^{2} - 8xy + 5y^{2} - 17 = 0$

## Hint

Both equations have $A = C = 5$, so $\cot 2\theta = \frac{A - C}{B} = 0$ and $2\theta = 90^\circ$, that is $\theta = 45^\circ$. Substitute $x = \frac{u-v}{\sqrt{2}}$ and $y = \frac{u+v}{\sqrt{2}}$, then read the standard form in $u$ and $v$.

## Solution

For $Ax^{2} + Bxy + Cy^{2} + Dx + Ey + F = 0$, a rotation by $\theta$ produces the cross coefficient $B' = B\cos 2\theta + \left(C - A\right)\sin 2\theta$. Setting $B' = 0$ gives $\cot 2\theta = \frac{A - C}{B}$. Both equations have $A = C = 5$. Hence $\cot 2\theta = 0$ and $2\theta = 90^\circ$, that is $\theta = 45^\circ$.

Use the rotation

$$x = \frac{u-v}{\sqrt{2}}, \qquad y = \frac{u+v}{\sqrt{2}},$$

for which $x^{2} + y^{2} = u^{2} + v^{2}$ and $xy = \frac{u^{2} - v^{2}}{2}$. The $u$-axis is the line $y = x$ and the $v$-axis is the line $y = -x$.

**Part (a).**

$$5\left(x^{2} + y^{2}\right) + 6xy = 5\left(u^{2} + v^{2}\right) + 3\left(u^{2} - v^{2}\right) = 8u^{2} + 2v^{2}$$

$$8u^{2} + 2v^{2} = 18 \implies 4u^{2} + v^{2} = 9 \implies \frac{u^{2}}{9/4} + \frac{v^{2}}{9} = 1$$

This is an ellipse centered at the origin with semi-axis $\frac{3}{2}$ along the $u$-axis and semi-axis $3$ along the $v$-axis. To sketch it, draw the intercepts $\left(\pm\frac{3\sqrt{2}}{4}, \pm\frac{3\sqrt{2}}{4}\right)$ on the line $y = x$ and $\left(\mp\frac{3\sqrt{2}}{2}, \pm\frac{3\sqrt{2}}{2}\right)$ on the line $y = -x$, then connect them as an ellipse tilted by $45^\circ$, elongated along $y = -x$.

![Ellipse 5x^2 + 6xy + 5y^2 - 18 = 0 centered at the origin, with major axis along y = -x and minor axis along y = x](/diagrams/calc2-quiz-pop-06-q04-fig1.svg)

**Part (b).**

$$5\left(x^{2} + y^{2}\right) - 8xy = 5\left(u^{2} + v^{2}\right) - 4\left(u^{2} - v^{2}\right) = u^{2} + 9v^{2}$$

$$u^{2} + 9v^{2} = 17 \implies \frac{u^{2}}{17} + \frac{v^{2}}{17/9} = 1$$

This is an ellipse centered at the origin with semi-axis $\sqrt{17}$ along the $u$-axis and semi-axis $\frac{\sqrt{17}}{3}$ along the $v$-axis. To sketch it, draw the intercepts $\left(\pm\frac{\sqrt{34}}{2}, \pm\frac{\sqrt{34}}{2}\right)$ on the line $y = x$ and $\left(\mp\frac{\sqrt{34}}{6}, \pm\frac{\sqrt{34}}{6}\right)$ on the line $y = -x$, then connect them as an ellipse tilted by $45^\circ$, elongated along $y = x$.

![Ellipse 5x^2 - 8xy + 5y^2 - 17 = 0 centered at the origin, with major axis along y = x and minor axis along y = -x](/diagrams/calc2-quiz-pop-06-q04-fig2.svg)
