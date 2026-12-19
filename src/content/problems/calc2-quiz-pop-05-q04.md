---
id: "calc2-quiz-pop-05-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 5 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-05"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-05-q04.py"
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

Buatlah sketsa dari persamaan berikut. Hitung titik puncak, fokus dan directrix-nya.

**(a)** $(x - 1)^2 = 8(y - 2)$

**(b)** $(y - 1)^2 = 8(x - 2)$

## Hint

Each equation is a translated parabola. Set $X = x - 1$ and $Y = y - 2$ in part (a), and $X = x - 2$ and $Y = y - 1$ in part (b). Part (a) becomes $X^2 = 4pY$ and opens up, part (b) becomes $Y^2 = 4pX$ and opens right, with $4p = 8$. Locate the vertex first, then move $p$ units along the axis of symmetry.

## Solution

**Part (a).** Write $X = x - 1$ and $Y = y - 2$, so $X^2 = 8Y = 4pY$ with $p = 2$. The parabola opens upward and its vertex is

$$(x, y) = (1, 2).$$

The focus is $p = 2$ units above the vertex,

$$(1, 2 + 2) = (1, 4),$$

and the directrix is $2$ units below it,

$$y = 2 - 2 = 0.$$

For the sketch, the parabola has its lowest point at $(1, 2)$ and passes through $(1 \pm 4, 4) = (-3, 4)$ and $(5, 4)$, the endpoints of the latus rectum.

**Part (b).** Write $X = x - 2$ and $Y = y - 1$, so $Y^2 = 8X = 4pX$ with $p = 2$. The parabola opens to the right and its vertex is

$$(x, y) = (2, 1).$$

The focus is $2$ units to the right of the vertex,

$$(2 + 2, 1) = (4, 1),$$

and the directrix is $2$ units to its left,

$$x = 2 - 2 = 0.$$

For the sketch, the parabola has its leftmost point at $(2, 1)$ and passes through $(4, 1 \pm 4) = (4, -3)$ and $(4, 5)$, the endpoints of the latus rectum.