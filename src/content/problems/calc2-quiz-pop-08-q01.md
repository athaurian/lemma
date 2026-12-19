---
id: "calc2-quiz-pop-08-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 8 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-08"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-08-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 8.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover lines 'Kalkulus 2, Genap 2022/2023' and 'Jumat, 5 Mei 2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
  - "The problem asks for a hand sketch. The solution describes the hyperbolas in words instead of embedding a diagram."
---

## Problem

Untuk soal nomor 1 - 3 mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

**1. Gambarkanlah sketsa kurva ketinggian (level curve) secara manual yang dihasilkan dari perpotongan kurva fungsi dua peubah $f$ dengan bidang $z = c$ yang didefinisikan di bawah ini. Jelaskan juga bagaimana gambar kurva ketinggian tersebut diperoleh.**

**a.** $f(x,y) = 4y^2 - x^2$, $c = 1$

**b.** $f(x,y) = 8x^2 - 2y^2$, $c = 2$

## Hint

A level curve at height $c$ is the set of points in the $xy$-plane with $f(x,y) = c$. Both functions involve only $x^2$ and $y^2$, which makes each equation a conic. Solve for one variable and compare with the standard forms of a hyperbola.

## Solution

**Part a.** The level curve is the projection onto the $xy$-plane of the intersection of the surface $z = 4y^2 - x^2$ with the plane $z = 1$, that is, the set of points satisfying

$$4y^2 - x^2 = 1 \iff \frac{y^2}{1/4} - x^2 = 1.$$

This is a hyperbola centered at the origin whose transverse axis lies on the $y$-axis, so it opens upward and downward. Solving for $y$ gives $y = \pm\frac{\sqrt{x^2+1}}{2}$, and the vertices, at $x = 0$, are $(0, \pm 1/2)$. For large $|x|$ the branches approach $\frac{y^2}{1/4} = x^2$, that is, the asymptotes $y = \pm x/2$. To sketch it, mark the vertices, draw the two asymptote lines through the origin, and trace the upper and lower branches through, for example, $(\pm 1, \pm\sqrt{2}/2)$.

**Part b.** Here the plane is $z = 2$ and

$$8x^2 - 2y^2 = 2 \iff 4x^2 - y^2 = 1 \iff \frac{x^2}{1/4} - y^2 = 1.$$

This is again a hyperbola centered at the origin, with transverse axis on the $x$-axis, so it opens left and right. Solving for $y$ gives $y = \pm\sqrt{4x^2-1}$, and the vertices, at $y = 0$, are $(\pm 1/2, 0)$. The asymptotes come from $\frac{x^2}{1/4} = y^2$, that is, $y = \pm 2x$. Sketch by marking the vertices, drawing the asymptotes, and tracing the left and right branches through, for example, $(\pm\sqrt{2}/2, \pm 1)$.

In both parts the picture is obtained the same way. Cut the surface $z = f(x,y)$ with the horizontal plane $z = c$, then draw the resulting equation in the $xy$-plane. Because $f$ is a difference of squares in $x$ and $y$, every level curve with $c \neq 0$ is a hyperbola centered at the origin, and the axis of the positive squared term gives its opening direction.
