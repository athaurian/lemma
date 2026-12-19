---
id: "dm2-postclass-quiz-06-q08"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 06 - Kode Soal DK (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-06-dk"
question_number: 4
question_label: "4DK"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 8)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 8)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed from it."
  - "Kode Soal BG, DK and EB are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 12 Maret 2026) as 2025/2026 Even."
  - "The rubric marks some factors of the generating function in red and blue; the colors are not reproduced, the factors are transcribed plainly."
---

## Problem

Terdapat 120 buah mangga identik yang akan diletakkan ke dalam tiga keranjang berbeda. Setiap keranjang harus diisi mangga dengan ketentuan keranjang pertama harus berisi maksimal 32 buah mangga dan keranjang kedua dapat diisi minimal 21 buah mangga. Jelaskan bagaimana menghitung banyaknya cara untuk meletakkan 120 buah mangga identik tersebut ke dalam tiga keranjang berbeda menggunakan dua pendekatan. Anda tidak perlu menghitung hingga hasil akhir.

a. [8] Menggunakan aturan kombinatorik/teknik berhitung dasar

b. [12] Memanfaatkan representasi fungsi pembangkit.

## Hint

Subtract the forced minimum from each basket, then count with stars and bars and remove the cases where the first basket exceeds its cap. The same count is the coefficient of $z^{120}$ in a product of three geometric factors.

## Solution

Let $x_1, x_2, x_3$ be the numbers of mangoes in the three distinct baskets, so $x_1+x_2+x_3 = 120$ with $x_1 \ge 1$, $x_2 \ge 21$, $x_3 \ge 1$ and $x_1 \le 32$.

**a. Counting rules.** Put $u = x_1-1$, $v = x_2-21$, $w = x_3-1$. Then

$$u+v+w = 97, \qquad 0 \le u \le 31.$$

Without the cap, stars and bars gives $\binom{99}{2} = 4851$. The excluded cases have $u \ge 32$, and with $u' = u-32$ they satisfy $u'+v+w = 65$, so there are $\binom{67}{2} = 2211$ of them. Hence the count is

$$4851 - 2211 = 2640.$$

**b. Generating functions.** The product

$$(z+\cdots+z^{32})(z^{21}+\cdots+z^{118})(z+\cdots+z^{98})$$

has one factor per basket: the first factor runs up to the cap 32, the second starts at the minimum 21, and the third starts at 1. The coefficient of $z^{120}$ is exactly the number of distributions,

$$[z^{120}](z+\cdots+z^{32})(z^{21}+\cdots+z^{118})(z+\cdots+z^{98}) = 2640,$$

matching part a. The upper bounds 118 and 98 are not binding, because the other baskets are nonempty.

## Rubric Notes

Point weight printed in the source: 20 points (8 + 12).

Official solution, verbatim (math in KaTeX):

a. [8] Menggunakan aturan kombinatorik/teknik berhitung dasar

- Karena keranjang kedua berisi minimal 21 buah mangga dan setiap keranjang harus diisi buah mangga, maka tersisa $120-21-1-1=97$ buah mangga untuk didistribusikan ke tiga keranjang.
- Banyak cara membagikan 97 buah mangga ke dalam tiga keranjang tanpa syarat: $\frac{99!}{97!\,2!}$.
- Banyak cara membagikan 97 buah mangga ke dalam tiga keranjang jika keranjang pertama berisi minimal 33 buah, terdapat: $\frac{66!}{64!\,2!}$ cara (karena tersisa 64 buah mangga yang perlu didistribusikan).
- Banyak cara membagikan 97 buah manga ke dalam tiga keranjang dengan syarat keranjang pertama berisi maksimal 32 buah mangga dan keranjang kedua berisi minimal 21 buah mangga adalah $\frac{99!}{97!\,2!} - \frac{66!}{64!\,2!}$ cara.

b. [12] Memanfaatkan representasi fungsi pembangkit.

Banyaknya cara untuk meletakkan 120 buah manga ke dalam tiga keranjang berbeda dapat diperoleh dari koefisien $z^{120}$ pada perkalian fungsi pembangkit berikut.

$$(z + z^{2} + z^{3} + \cdots + z^{32})(z^{21} + z^{22} + z^{23} + \cdots + z^{118})(z + z^{2} + z^{3} + \cdots + z^{98})$$

Bagian berwarna merah wajib terkait adanya batasan jumlah minimal dan maksimal mangga. Bagian berwarna biru opsional, bisa dituliskan "tak hingga", tapi jika dibuat berhingga, maka batas atas untuk keranjang 2 dan 3 adalah seperti pada solusi tersebut.

[Verification Note: the rubric's complement term subtracts 33 from the remaining 97, but the first basket's minimum of 1 was already removed, so $x_1 \ge 33$ leaves $97-32 = 65$ to distribute: $\binom{67}{2} = \frac{67!}{65!\,2!} = 2211$, not $\frac{66!}{64!\,2!} = 2145$. The count is $\binom{99}{2}-\binom{67}{2} = 4851-2211 = 2640$, confirmed by exhaustive enumeration.]
