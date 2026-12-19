---
id: "dm2-postclass-quiz-06-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 06 - Kode Soal BG (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-06-bg"
question_number: 4
question_label: "4BG"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed from it."
  - "Kode Soal BG, DK and EB are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 12 Maret 2026) as 2025/2026 Even."
  - "The rubric marks some factors of the generating function in red and blue; the colors are not reproduced, the factors are transcribed plainly."
---

## Problem

Terdapat 100 buah alpukat identik yang akan diletakkan ke dalam tiga keranjang berbeda. Setiap keranjang harus diisi alpukat dengan ketentuan keranjang pertama harus berisi minimal 16 buah alpukat dan keranjang ketiga hanya dapat diisi maksimal 50 buah alpukat. Jelaskan bagaimana menghitung banyaknya cara untuk meletakkan 100 buah alpukat identik tersebut ke dalam tiga keranjang berbeda menggunakan dua pendekatan. Anda tidak perlu menghitung hingga hasil akhir.

a. [8] Menggunakan aturan kombinatorik/teknik berhitung dasar

b. [12] Memanfaatkan representasi fungsi pembangkit.

## Hint

Subtract the forced minimum from each basket, then count the remaining distributions with stars and bars and remove the cases where the third basket exceeds its cap. The same count is the coefficient of $z^{100}$ in a product of three geometric factors.

## Solution

Let $x_1, x_2, x_3$ be the numbers of avocados in the three distinct baskets, so $x_1+x_2+x_3 = 100$ with $x_1 \ge 16$, $x_2 \ge 1$, $x_3 \ge 1$ and $x_3 \le 50$.

**a. Counting rules.** Put $u = x_1-16$, $v = x_2-1$, $w = x_3-1$. Then

$$u+v+w = 82, \qquad 0 \le w \le 49.$$

Without the cap, stars and bars gives $\binom{84}{2} = 3486$. The excluded cases have $w \ge 50$, and with $w' = w-50$ they satisfy $u+v+w' = 32$, so there are $\binom{34}{2} = 561$ of them. Hence the count is

$$3486 - 561 = 2925.$$

**b. Generating functions.** The product

$$(z^{16}+\cdots+z^{98})(z+\cdots+z^{83})(z+\cdots+z^{50})$$

has one factor per basket: the first factor starts at the minimum 16, the second at 1, and the third runs from 1 to the cap 50. The coefficient of $z^{100}$ is exactly the number of distributions,

$$[z^{100}](z^{16}+\cdots+z^{98})(z+\cdots+z^{83})(z+\cdots+z^{50}) = 2925,$$

matching part a. The upper bounds 98 and 83 are not binding, because the other baskets are nonempty.

## Rubric Notes

Point weight printed in the source: 20 points (8 + 12).

Official solution, verbatim (math in KaTeX):

a. [8] Menggunakan aturan kombinatorik/teknik berhitung dasar

- Karena keranjang pertama berisi minimal 16 buah alpukat dan setiap keranjang harus diisi alpukat, maka tersisa $100-16-1-1=82$ buah alpukat untuk didistribusikan ke tiga keranjang.
- Banyak cara membagikan 82 buah alpukat ke dalam tiga keranjang tanpa syarat: $\frac{84!}{82!\,2!}$.
- Banyak cara membagikan 82 buah alpukat ke dalam tiga keranjang jika keranjang ketiga berisi minimal 51 buah, terdapat: $\frac{33!}{31!\,2!}$ cara (karena tersisa 31 buah alpukat yang perlu didistribusikan).
- Banyak cara membagikan 82 buah alpukat ke dalam tiga keranjang dengan syarat keranjang pertama berisi minimal 16 buah alpukat dan keranjang kedua berisi maksimal 50 buah alpukat adalah $\frac{84!}{82!\,2!} - \frac{33!}{31!\,2!}$ cara.

b. [12] Memanfaatkan representasi fungsi pembangkit.

Banyaknya cara untuk meletakkan 100 buah alpukat ke dalam tiga keranjang berbeda dapat dilihat pada koefisien dari $z^{100}$ dari perkalian fungsi pembangkit berikut.

$$(z^{16} + z^{17} + z^{18} + \cdots + z^{98})(z + z^{2} + z^{3} + \cdots + z^{83})(z + z^{2} + z^{3} + \cdots + z^{50})$$

Bagian berwarna merah wajib terkait adanya batasan jumlah minimal dan maksimal alpukat. Bagian berwarna biru opsional, bisa dituliskan "tak hingga", tapi jika dibuat berhingga, maka batas atas untuk keranjang 1 dan 2 adalah seperti pada solusi tersebut.

[Verification Note: the rubric's complement term subtracts 51 from the remaining 82, but the third basket's minimum of 1 was already removed, so $x_3 \ge 51$ leaves $82-50 = 32$ to distribute: $\binom{34}{2} = \frac{34!}{32!\,2!} = 561$, not $\frac{33!}{31!\,2!} = 528$. The count is $\binom{84}{2}-\binom{34}{2} = 3486-561 = 2925$, confirmed by exhaustive enumeration. The final bullet also says "keranjang kedua" where the cap applies to "keranjang ketiga".]
