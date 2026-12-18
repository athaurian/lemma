---
id: "calc1-ti-03-q06"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 3 Kalkulus 1"
paper_slug: "calc1-ti-03"
question_number: 6
question_label: "6"
points: 15
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/assignments/ti_03.pdf (p. 3)"
rubric_files:
  - "calc_01/assignments/solutions/solusi_rubrik_tugas_individu_3.pdf (p. 9-10)"
has_diagram: false
has_illegible: false
---

## Problem

Dengan menggunakan metode dekomposisi pecahan parsial, tentukan:

$$\int \frac{4x^3 + x^2 + 2x + 8}{(x-1)^2(x^2+4)}\,dx$$

## Hint

The numerator has degree 3 and the denominator degree 4, so no long division is needed. Because $(x-1)^2$ is a repeated linear factor and $x^2+4$ is an irreducible quadratic factor, use $\frac{A}{x-1} + \frac{B}{(x-1)^2} + \frac{Cx+D}{x^2+4}$.

## Solution

The denominator has a repeated linear factor and an irreducible quadratic factor, so

$$\frac{4x^3 + x^2 + 2x + 8}{(x-1)^2(x^2+4)} = \frac{A}{x-1} + \frac{B}{(x-1)^2} + \frac{Cx+D}{x^2+4}.$$

Multiplying by $(x-1)^2(x^2+4)$:

$$4x^3 + x^2 + 2x + 8 = A(x-1)(x^2+4) + B(x^2+4) + (Cx+D)(x-1)^2.$$

Substituting $x = 1$:

$$15 = 5B \quad\Longrightarrow\quad B = 3.$$

Expanding the right side and comparing coefficients:

- $x^3$: $A + C = 4$
- $x^2$: $-A + B - 2C + D = 1$
- $x$: $4A + C - 2D = 2$
- constant: $-4A + 4B + D = 8$

With $B = 3$, the constant equation reduces to $D = 4A - 4$ and the $x^3$ equation to $C = 4 - A$. The $x^2$ equation becomes $-A + 3 - 2(4-A) + (4A-4) = 1$, that is $5A - 9 = 1$, so $A = 2$, and then $C = 2$ and $D = 4$. (The $x$ equation checks: $8 + 2 - 8 = 2$.)

The integral splits into

$$\int \frac{2}{x-1}\,dx + \int \frac{3}{(x-1)^2}\,dx + \int \frac{2x}{x^2+4}\,dx + \int \frac{4}{x^2+4}\,dx.$$

For the third term substitute $u = x^2 + 4$, $du = 2x\,dx$. For the fourth term use $\int \frac{dx}{x^2+4} = \frac{1}{2}\arctan\left(\frac{x}{2}\right)$:

$$\boxed{2\ln|x-1| - \frac{3}{x-1} + \ln(x^2+4) + 2\arctan\left(\frac{x}{2}\right) + C}.$$

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX):

- Derajat pembilang (3) lebih kecil dari derajat penyebut (4), sehingga dapat langsung didekomposisi
- Faktor $(x-1)^2$ adalah faktor linear berulang dan $x^2+4$ adalah faktor kuadrat tak tereduksi, sehingga $\frac{4x^3+x^2+2x+8}{(x-1)^2(x^2+4)} = \frac{A}{x-1} + \frac{B}{(x-1)^2} + \frac{Cx+D}{x^2+4}$
- Kalikan kedua ruas dengan $(x-1)^2(x^2+4)$: $4x^3 + x^2 + 2x + 8 = A(x-1)(x^2+4) + B(x^2+4) + (Cx+D)(x-1)^2$
- Substitusi $x = 1$: $15 = 5B \Rightarrow B = 3$
- Jabarkan ruas kanan, lalu samakan koefisiennya: $x^3$: $A + C = 4$, $x^2$: $-A + B - 2C + D = 1$, $x$: $4A + C - 2D = 2$, konstanta: $-4A + 4B + D = 8$
- Dengan $B = 3$, persamaan konstanta memberi $D = 4A - 4$ dan persamaan $x^3$ memberi $C = 4 - A$. Substitusikan ke persamaan $x^2$: $-A + 3 - 2(4-A) + (4A-4) = 1 \Rightarrow 5A - 9 = 1 \Rightarrow A = 2$
- Sehingga $C = 2$ dan $D = 4$ (cek persamaan $x$: $8 + 2 - 8 = 2$, sesuai). Integralnya menjadi $\int \frac{2}{x-1}\,dx + \int \frac{3}{(x-1)^2}\,dx + \int \frac{2x}{x^2+4}\,dx + \int \frac{4}{x^2+4}\,dx$
- Hitung tiap suku (suku ketiga dengan substitusi $u = x^2+4$, $du = 2x\,dx$): $\int \frac{2}{x-1}\,dx = 2\ln|x-1|$, $\int \frac{3}{(x-1)^2}\,dx = -\frac{3}{x-1}$, $\int \frac{2x}{x^2+4}\,dx = \ln(x^2+4)$, $\int \frac{4}{x^2+4}\,dx = 4\cdot\frac{1}{2}\arctan(x/2) = 2\arctan(x/2)$
- Jawaban akhir: $2\ln|x-1| - \frac{3}{x-1} + \ln(x^2+4) + 2\arctan(x/2) + C$

Grading breakdown (verbatim, Indonesian):

- Menuliskan bentuk dekomposisi $\frac{A}{x-1} + \frac{B}{(x-1)^2} + \frac{Cx+D}{x^2+4}$ dengan benar (Nilai max 3)
- Menyamakan pembilang dan membentuk sistem persamaan dengan benar (Nilai max 3)
- Memperoleh $A = 2$, $B = 3$, $C = 2$, $D = 4$. Tiap konstanta [1 poin] (Nilai max 4)
- Mengintegralkan tiap suku dengan benar. Tiap suku [1 poin]. Jika konstanta sebelumnya salah, tetapi integrasi benar dengan hasil yang bersesuaian, tetap berikan poin penuh. (Nilai max 4)
- Menuliskan hasil akhir lengkap dengan $+ C$ (Nilai max 1)
- **Total: 15**
