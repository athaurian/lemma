---
id: "dm2-postclass-quiz-06-q12"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 06 - Kode Soal EB (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-06-eb"
question_number: 4
question_label: "4EB"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 12)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 12)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed from it."
  - "Kode Soal BG, DK and EB are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 12 Maret 2026) as 2025/2026 Even."
  - "The rubric marks some factors of the generating function in red and blue; the colors are not reproduced, the factors are transcribed plainly."
---

## Problem

Terdapat 110 buah apel identik yang akan diletakkan ke dalam tiga keranjang berbeda. Setiap keranjang harus diisi apel dengan ketentuan keranjang pertama harus berisi maksimal 40 buah apel dan keranjang ketiga dapat diisi minimal 17 buah apel. Jelaskan bagaimana menghitung banyaknya cara untuk meletakkan 110 buah apel identik tersebut ke dalam tiga keranjang berbeda menggunakan dua pendekatan. Anda tidak perlu menghitung hingga hasil akhir.

a. [8] Menggunakan aturan kombinatorik/teknik berhitung dasar

b. [12] Memanfaatkan representasi fungsi pembangkit.

## Hint

Subtract the forced minimum from each basket, then count with stars and bars and remove the cases where the first basket exceeds its cap. The same count is the coefficient of $z^{110}$ in a product of three geometric factors.

## Solution

Let $x_1, x_2, x_3$ be the numbers of apples in the three distinct baskets, so $x_1+x_2+x_3 = 110$ with $x_1 \ge 1$, $x_2 \ge 1$, $x_3 \ge 17$ and $x_1 \le 40$.

**a. Counting rules.** Put $u = x_1-1$, $v = x_2-1$, $w = x_3-17$. Then

$$u+v+w = 91, \qquad 0 \le u \le 39.$$

Without the cap, stars and bars gives $\binom{93}{2} = 4278$. The excluded cases have $u \ge 40$, and with $u' = u-40$ they satisfy $u'+v+w = 51$, so there are $\binom{53}{2} = 1378$ of them. Hence the count is

$$4278 - 1378 = 2900.$$

**b. Generating functions.** The product

$$(z+\cdots+z^{40})(z+\cdots+z^{92})(z^{17}+\cdots+z^{108})$$

has one factor per basket: the first factor runs up to the cap 40, the second starts at 1, and the third starts at the minimum 17. The coefficient of $z^{110}$ is exactly the number of distributions,

$$[z^{110}](z+\cdots+z^{40})(z+\cdots+z^{92})(z^{17}+\cdots+z^{108}) = 2900,$$

matching part a. The upper bounds 92 and 108 are not binding, because the other baskets are nonempty.

## Rubric Notes

Point weight printed in the source: 20 points (8 + 12).

Official solution, verbatim (math in KaTeX):

a. [8] Menggunakan aturan kombinatorik/teknik berhitung dasar

- Karena keranjang ketiga berisi minimal 17 buah apel dan setiap keranjang harus diisi buah apel, maka tersisa $110-17-1-1=91$ buah apel untuk didistribusikan ke tiga keranjang.
- Banyak cara membagikan 91 buah apel ke dalam tiga keranjang tanpa syarat: $\frac{93!}{91!\,2!}$.
- Banyak cara membagikan 91 buah apel ke dalam tiga keranjang jika keranjang pertama berisi minimal 41 buah, terdapat: $\frac{52!}{50!\,2!}$ cara (karena tersisa 50 buah apel yang perlu didistribusikan).
- Banyak cara membagikan 91 buah manga ke dalam tiga keranjang dengan syarat keranjang pertama berisi maksimal 40 buah apel dan keranjang ketiga berisi minimal 17 buah apel adalah $\frac{93!}{91!\,2!} - \frac{52!}{50!\,2!}$ cara.

b. [12] Memanfaatkan representasi fungsi pembangkit.

Banyaknya cara untuk meletakkan 110 buah manga ke dalam tiga keranjang berbeda dapat diperoleh dari koefisien $z^{110}$ pada perkalian fungsi pembangkit berikut.

$$(z + z^{2} + z^{3} + \cdots + z^{40})(z + z^{2} + z^{3} + \cdots + z^{92})(z^{17} + z^{18} + z^{19} + \cdots + z^{108})$$

Bagian berwarna merah wajib terkait adanya batasan jumlah minimal dan maksimal apel. Bagian berwarna biru opsional, bisa dituliskan "tak hingga", tapi jika dibuat berhingga, maka batas atas untuk keranjang 2 dan 3 adalah seperti pada solusi tersebut.

[Verification Note: the rubric's complement term subtracts 41 from the remaining 91, but the first basket's minimum of 1 was already removed, so $x_1 \ge 41$ leaves $91-40 = 51$ to distribute: $\binom{53}{2} = \frac{53!}{51!\,2!} = 1378$, not $\frac{52!}{50!\,2!} = 1326$. The count is $\binom{93}{2}-\binom{53}{2} = 4278-1378 = 2900$, confirmed by exhaustive enumeration.]
