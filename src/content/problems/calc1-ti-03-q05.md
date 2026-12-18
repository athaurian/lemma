---
id: "calc1-ti-03-q05"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 3 Kalkulus 1"
paper_slug: "calc1-ti-03"
question_number: 5
question_label: "5"
points: 14
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/assignments/ti_03.pdf (p. 3)"
rubric_files:
  - "calc_01/assignments/solutions/solusi_rubrik_tugas_individu_3.pdf (p. 8-9)"
has_diagram: false
has_illegible: false
---

## Problem

Diketahui turunan kedua dari fungsi $f$ dinyatakan sebagai berikut:

$$f''(x) = \frac{12x^2 + 6x + 4}{x+1}$$

Tentukan $f(x)$ jika diketahui bahwa $f'(0) = 3$ dan $f(1) = 2$.

## Hint

Divide the numerator by $x+1$ first, so the quotient is a polynomial plus a single $\frac{10}{x+1}$ term. Then integrate twice, fixing each constant from the given values.

## Solution

Divide the numerator by $x+1$:

$$f''(x) = \frac{12x^2 + 6x + 4}{x+1} = 12x - 6 + \frac{10}{x+1}.$$

Integrate once:

$$f'(x) = 6x^2 - 6x + 10\ln|x+1| + C_1.$$

The condition $f'(0) = 3$ forces $10\ln 1 + C_1 = 3$, so $C_1 = 3$:

$$f'(x) = 6x^2 - 6x + 10\ln|x+1| + 3.$$

Integrate again, using $\int \ln|x+1|\,dx = (x+1)\ln|x+1| - (x+1)$:

$$f(x) = 2x^3 - 3x^2 + 10(x+1)\ln|x+1| - 10(x+1) + 3x + C_2.$$

The condition $f(1) = 2$ forces

$$2 - 3 + 20\ln 2 - 20 + 3 + C_2 = 2 \quad\Longrightarrow\quad -18 + 20\ln 2 + C_2 = 2 \quad\Longrightarrow\quad C_2 = 20 - 20\ln 2.$$

$$f(x) = \boxed{2x^3 - 3x^2 + 10(x+1)\ln|x+1| - 10(x+1) + 3x + 20 - 20\ln 2}.$$

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX):

- Sederhanakan $f''(x)$: $f''(x) = \frac{12x^2+6x+4}{x+1} = 12x - 6 + \frac{10}{x+1}$
- Cari $f'(x)$: $f'(x) = \int\left(12x - 6 + \frac{10}{x+1}\right)dx = 6x^2 - 6x + 10\ln|x+1| + C_1$
- Gunakan $f'(0) = 3$: $f'(0) = 10\ln|1| + C_1 = 3$, maka $C_1 = 3$. Jadi $f'(x) = 6x^2 - 6x + 10\ln|x+1| + 3$
- Cari $f(x)$: $f(x) = \int(6x^2 - 6x + 10\ln|x+1| + 3)\,dx = 2x^3 - 3x^2 + 10(x+1)\ln|x+1| - 10(x+1) + 3x + C_2$
- Gunakan $f(1) = 2$: $f(1) = 2 - 3 + 20\ln|2| - 20 + 3 + C_2 = 2$, maka $-18 + 20\ln|2| + C_2 = 2$ dan $C_2 = 20 - 20\ln 2$
- Jadi $f(x) = 2x^3 - 3x^2 + 10(x+1)\ln|x+1| - 10(x+1) + 3x + 20 - 20\ln 2$

Grading breakdown (verbatim, Indonesian):

- Menyederhanakan $f''(x)$ dengan pembagian polinom (Nilai max 2)
- Mengintegralkan $f''(x)$ menjadi $f'(x)$ dengan tepat (Nilai max 3)
- Menggunakan $f'(0)$ untuk memperoleh $C$ dengan tepat (Nilai max 1)
- Menuliskan hasil $f'(x)$ dengan tepat (Nilai max 1)
- Mengintegralkan $f'(x)$ menjadi $f(x)$ dengan tepat (Nilai max 5)
- Menggunakan $f(1)$ untuk memperoleh $C$ dengan tepat (Nilai max 1)
- Menuliskan hasil $f(x)$ dengan tepat (Nilai max 1)
- **Total: 14**
