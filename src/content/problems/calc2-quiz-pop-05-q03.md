---
id: "calc2-quiz-pop-05-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 5 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-05"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-05-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 5.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Genap 2022/2023'."
  - "The NPM selection rule is quoted verbatim from the paper's Petunjuk."
---

## Problem

Untuk setiap nomor soal $n$ hitunglah $d = 10 - (n \bmod 3)$ dan lihat digit ke-$d$ dari NPM Anda. Jika digit ke-$d$ tersebut genap kerjakanlah soal (a), jika ganjil kerjakan soal (b) pada nomor tersebut.

Buatlah sketsa dari dua persamaan berikut. Apakah perbedaannya? Hitung titik fokus dan titik puncak (vertex) dari masing-masing persamaan tersebut.

**(a)** $9x^2 + 4y^2 = 36$ dan $9x^2 - 4y^2 = 36$

**(b)** $9x^2 + 16y^2 = 144$ dan $9x^2 - 16y^2 = 144$

## Hint

Divide each equation by its right-hand side and compare the signs. A plus sign gives an ellipse and a minus sign gives a hyperbola. For the ellipse the focal distance satisfies $c^2 = |a^2 - b^2|$ along the longer axis. For the hyperbola it satisfies $c^2 = a^2 + b^2$ along the transverse axis.

## Solution

**Part (a).** The first equation is

$$9x^2 + 4y^2 = 36 \iff \frac{x^2}{4} + \frac{y^2}{9} = 1.$$

This is an ellipse with major axis on the $y$-axis, $a^2 = 9$, $b^2 = 4$ and $c^2 = 9 - 4 = 5$. Its vertices are $(0, \pm 3)$ and its foci are $(0, \pm \sqrt{5})$.

The second equation is

$$9x^2 - 4y^2 = 36 \iff \frac{x^2}{4} - \frac{y^2}{9} = 1.$$

This is a hyperbola opening left and right, with $a^2 = 4$, $b^2 = 9$ and $c^2 = 4 + 9 = 13$. Its vertices are $(\pm 2, 0)$ and its foci are $(\pm \sqrt{13}, 0)$.

The difference is the sign of the $y^2$ term. The first curve is a bounded ellipse with vertices on the $y$-axis. The second is an unbounded hyperbola with two branches and vertices on the $x$-axis.

**Part (b).** The first equation is

$$9x^2 + 16y^2 = 144 \iff \frac{x^2}{16} + \frac{y^2}{9} = 1.$$

This is an ellipse with major axis on the $x$-axis, $a^2 = 16$, $b^2 = 9$ and $c^2 = 16 - 9 = 7$. Its vertices are $(\pm 4, 0)$ and its foci are $(\pm \sqrt{7}, 0)$.

The second equation is

$$9x^2 - 16y^2 = 144 \iff \frac{x^2}{16} - \frac{y^2}{9} = 1.$$

This is a hyperbola with $a^2 = 16$, $b^2 = 9$ and $c^2 = 16 + 9 = 25$. Its vertices are $(\pm 4, 0)$ and its foci are $(\pm 5, 0)$.

The two curves share the same vertices, but the ellipse has foci $(\pm \sqrt{7}, 0)$ inside it while the hyperbola has foci $(\pm 5, 0)$ beyond its vertices. The ellipse is closed and the hyperbola has two branches.