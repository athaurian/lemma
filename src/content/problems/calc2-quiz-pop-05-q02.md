---
id: "calc2-quiz-pop-05-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 5 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-05"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-05-q02.py"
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

Buatlah sketsa parabola dengan persamaan berikut. Hitung dan tunjukkan pada sketsa titik puncak, fokus, dan garis directrix-nya.

**(a)** $y^2 = \frac{1}{3}x$

**(b)** $y^2 = \frac{1}{5}x$

## Hint

Both parabolas have the form $y^2 = 4px$ with vertex at the origin and open to the right. The focus is $(p, 0)$ and the directrix is $x = -p$.

## Solution

**Part (a).** Comparing $y^2 = \frac{1}{3}x$ with $y^2 = 4px$ gives $4p = \frac{1}{3}$, so $p = \frac{1}{12}$. Therefore

- Vertex (titik puncak): $(0, 0)$.
- Focus (titik fokus): $\left(\frac{1}{12}, 0\right)$.
- Directrix: $x = -\frac{1}{12}$.

For the sketch, solve for $x = 3y^2$. The parabola opens to the right from the origin, passes through $(3, \pm 1)$, and the latus rectum through the focus has endpoints $\left(\frac{1}{12}, \pm \frac{1}{6}\right)$.

**Part (b).** Comparing $y^2 = \frac{1}{5}x$ with $y^2 = 4px$ gives $4p = \frac{1}{5}$, so $p = \frac{1}{20}$. Therefore

- Vertex (titik puncak): $(0, 0)$.
- Focus (titik fokus): $\left(\frac{1}{20}, 0\right)$.
- Directrix: $x = -\frac{1}{20}$.

For the sketch, $x = 5y^2$. The parabola opens to the right from the origin, passes through $(5, \pm 1)$, and the latus rectum through the focus has endpoints $\left(\frac{1}{20}, \pm \frac{1}{10}\right)$.