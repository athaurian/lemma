---
id: "calc2-quiz-pop-04-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 4 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-04"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-04-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 4.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The formulas are embedded as images in the source PDF and were read from the extracted image objects at native resolution."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Kalkulus 2, Genap 2022/2023'."

---

## Problem

Untuk soal nomor 1 - 3 mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

**3. Tentukanlah himpunan konvergensi (convergence set) dari deret berikut.**

**a.** $$\sum_{n=1}^{\infty} (-1)^n \frac{x^n}{n^2 2^n}$$

**b.** $$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{x^n}{n^3 3^n}$$

## Hint

Factor the powers to get a $p$-series factor times a geometric factor: $t = \frac{x}{2}$ in part a and $t = \frac{x}{3}$ in part b. Then check both endpoints, where the $p$-series determines convergence.

## Solution

**Part a.** Write $t = \dfrac{x}{2}$. The series becomes $\sum_{n=1}^{\infty} (-1)^n \dfrac{t^n}{n^2}$. The ratio of successive term magnitudes is $\dfrac{n^2}{(n+1)^2}|t| \to |t|$, so the series converges absolutely for $|t| < 1$, that is $|x| < 2$.

At $x = 2$ ($t = 1$) the series is $\sum_{n=1}^{\infty} \dfrac{(-1)^n}{n^2} = -\dfrac{\pi^2}{12}$, and at $x = -2$ ($t = -1$) it is $\sum_{n=1}^{\infty} \dfrac{1}{n^2} = \dfrac{\pi^2}{6}$. Both converge absolutely because $\dfrac{1}{n^2}$ is a convergent $p$-series with $p = 2$.

The convergence set is $[-2, 2]$.

**Part b.** Write $t = \dfrac{x}{3}$. The series becomes $\sum_{n=1}^{\infty} (-1)^{n+1} \dfrac{t^n}{n^3}$. The ratio of successive term magnitudes is $\dfrac{n^3}{(n+1)^3}|t| \to |t|$, so the series converges absolutely for $|t| < 1$, that is $|x| < 3$.

At $x = 3$ ($t = 1$) the series is $\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}}{n^3}$, and at $x = -3$ ($t = -1$) it is $-\sum_{n=1}^{\infty} \dfrac{1}{n^3}$. Both converge absolutely because $\dfrac{1}{n^3}$ is a convergent $p$-series with $p = 3$.

The convergence set is $[-3, 3]$.
