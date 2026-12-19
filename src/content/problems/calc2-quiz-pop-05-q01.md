---
id: "calc2-quiz-pop-05-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 5 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-05"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-05-q01.py"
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

Gambarkan persamaan irisan kerucut berikut dan tunjukkan titik fokusnya. Apakah jenis dari irisan kerucut tersebut? Jelaskan alasan Anda.

**(a)** $4x^2 + 5y^2 = 16$

**(b)** $4x^2 + 6y^2 = 36$

## Hint

Rewrite each equation in the standard form $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$. Both squared terms are positive, which means both curves are ellipses. The foci lie on the longer axis at distance $c$ from the center, where $c^2 = a^2 - b^2$ with $a^2 > b^2$.

## Solution

**Part (a).** Divide $4x^2 + 5y^2 = 16$ by $16$:

$$\frac{x^2}{4} + \frac{y^2}{16/5} = 1.$$

Since $4 > \frac{16}{5}$, the major axis is the $x$-axis with $a^2 = 4$ and $b^2 = \frac{16}{5}$. Hence

$$c^2 = a^2 - b^2 = 4 - \frac{16}{5} = \frac{4}{5}, \qquad c = \frac{2}{\sqrt{5}} = \frac{2\sqrt{5}}{5}.$$

Both squared terms are positive and the right side is positive, so the curve is an **ellipse**, centered at $(0,0)$ with vertices $(\pm 2, 0)$ and foci

$$\left(\pm \frac{2\sqrt{5}}{5},\, 0\right).$$

The sketch is a horizontally elongated oval through $(\pm 2, 0)$ and $\left(0, \pm \frac{4\sqrt{5}}{5}\right)$, with both foci on the $x$-axis inside the oval.

**Part (b).** Divide $4x^2 + 6y^2 = 36$ by $36$:

$$\frac{x^2}{9} + \frac{y^2}{6} = 1.$$

Here $a^2 = 9$ and $b^2 = 6$, so

$$c^2 = 9 - 6 = 3, \qquad c = \sqrt{3}.$$

Again both squared terms are positive, so the curve is an **ellipse**, centered at $(0,0)$ with vertices $(\pm 3, 0)$ and foci $(\pm \sqrt{3}, 0)$. The sketch is a horizontally elongated oval through $(\pm 3, 0)$ and $(0, \pm \sqrt{6})$, with the foci on the $x$-axis.