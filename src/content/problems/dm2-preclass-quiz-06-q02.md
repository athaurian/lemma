---
id: "dm2-preclass-quiz-06-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 06 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-06"
question_number: 2
question_label: "2"
points: 30
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 06_ Attempt review.pdf (pp. 4-5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (30.00/30.00)."
  - "Moodle multianswer with 44 fill-ins along the generating-function derivation. correct_choice is null because an unlabeled 44-value array would be meaningless, and the accepted value of every blank is tabulated in Rubric Notes."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 200-300 DPI page renders and cross-checked against the span dump."
  - "The attempt's submitted values inside the answer boxes were replaced by [Blank] placeholders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diberikan sebuah relasi rekurensi $a_n = 4a_{n-1} + 3^{n-1}, a_0 = 1, n \ge 1$. Tentukan bentuk eksplisitnya menggunakan Fungsi Pembangkit dengan melengkapi tahap-tahap berikut.

*Petunjuk umum: Hindari penggunaan spasi atau tanda kurung untuk jawaban yang bukan berupa bilangan bulat. Bentuk isian $a^b$ dapat dituliskan dengan a^b, sedangkan bentuk $a_k$ dapat dituliskan dengan ak.*

Mengubah relasi rekurensi ke dalam representasi deret pangkat.

$$
\sum_{n=k}^{\infty} a_n z^n = \sum_{n=k}^{\infty} 4a_{n-1}z^n + \sum_{n=k}^{\infty} 3^{n-1}z^n
$$

dengan nilai $k = $ [Blank]

Jabarkan masing-masing suku berdasarkan nilai $k$ yang telah ditentukan. (Petunjuk: Pada setiap bentuk $[c]\, z^{[d]}$ berikut, $c$ adalah koefisien dari $z^d$ yang dapat dituliskan dalam format $a_i$ (i=0,1,2,3,...) untuk menyatakan $a_i$, sedangkan $d$ adalah pangkat dari variabel $z$ yang bersesuaian).

i. $\sum_{n=k}^{\infty} a_n z^n = [Blank]\, z^{[Blank]} + [Blank]\, z^{[Blank]} + [Blank]\, z^{[Blank]} + \dots$ (isian berupa $a_i$ atau bilangan bulat)

ii. $\sum_{n=k}^{\infty} 4a_{n-1}z^n = 4 \cdot ([Blank]\, z^{[Blank]} + [Blank]\, z^{[Blank]} + [Blank]\, z^{[Blank]} + \dots)$ (isian berupa $a_i$ atau bilangan bulat)

iii. $\sum_{n=k}^{\infty} 3^{n-1}z^n = [Blank]\, z^{[Blank]} + [Blank]\, z^{[Blank]} + [Blank]\, z^{[Blank]} + \dots$ (isian berupa bilangan bulat)

Misalkan $G(z) = a_0 z^0 + a_1 z^1 + a_2 z^2 + \dots$, dengan memperhatikan syarat awal yang diberikan, maka kita dapat ubah bentuk $i, ii,$ dan $iii$ menjadi sebagai berikut.

i. $\sum_{n=k}^{\infty} a_n z^n = G(z) - [Blank]$

ii. $\sum_{n=k}^{\infty} 4a_{n-1}z^n = [Blank]\, z \cdot (G(z))$

iii. $\sum_{n=k}^{\infty} 3^{n-1}z^n = z([Blank]\, z^{[Blank]} + [Blank]\, z^{[Blank]} + [Blank]\, z^{[Blank]} + \dots) = z/[Blank]$ (isian kotak terakhir ini berupa bentuk tertutup fungsi pembangkit dalam format $1 - cz$)

Dari bentuk $i = ii + iii$ diperoleh sebagai berikut.

$$
G(z) - [Blank] = [Blank]\, z \cdot G(z) + (z/[Blank])
$$

Kelompokkan $G(z)$ ke ruas kiri dan sisanya ke ruas kanan.

$$
G(z)([Blank] - [Blank]\, z) = [Blank] + (z/[Blank])
$$

Sehingga diperoleh bentuk tertutup akhir sebagai berikut.

$G(z) = ([Blank] - [Blank]\, z)/((1-3z)([Blank] - [Blank]\, z))$ .................... (iv)

Lakukan dekomposisi parsial untuk menemukan $A$ dan $B$ sedemikian hingga dari bentuk tertutup (iv) pada baris sebelumnya dapat didekomposisi menjadi $\frac{A}{(1-3z)} + (B/([Blank] - [Blank]\, z))$ dan diperoleh $A = [Blank]$, $B = [Blank]$.

Berdasarkan bentuk tertutup (iv) yang diperoleh serta nilai $A$ dan $B$, bentuk eksplisit dari relasi rekurensi $a_n = 4a_{n-1} + 3^{n-1}, a_0 = 1, n \ge 1$ adalah $a_n = A \cdot p^n + B \cdot q^n$ dengan $p = [Blank]$ dan $q = [Blank]$.

## Hint

Convert the recurrence to an equation for $G(z) = \sum_{n \ge 0} a_n z^n$. Summing over $n \ge 1$ shifts the index, so the $a_{n-1}$ term becomes $4zG(z)$ and the $3^{n-1}$ term becomes $z/(1-3z)$. Solve for $G(z)$, split it into partial fractions, and expand each geometric series.

## Solution

Let $G(z) = \sum_{n \ge 0} a_n z^n$. Since $a_0 = 1$,

$$
\sum_{n \ge 1} a_n z^n = G(z) - 1, \qquad \sum_{n \ge 1} a_{n-1} z^n = z G(z), \qquad \sum_{n \ge 1} 3^{n-1} z^n = z \sum_{m \ge 0} 3^m z^m = \frac{z}{1-3z}.
$$

Substituting into the recurrence for $n \ge 1$:

$$
G(z) - 1 = 4z G(z) + \frac{z}{1-3z}.
$$

Collecting $G(z)$ on the left:

$$
G(z)(1-4z) = 1 + \frac{z}{1-3z} = \frac{1-2z}{1-3z}, \qquad G(z) = \frac{1-2z}{(1-3z)(1-4z)}.
$$

For the partial fractions, write

$$
\frac{1-2z}{(1-3z)(1-4z)} = \frac{A}{1-3z} + \frac{B}{1-4z},
$$

so $A(1-4z) + B(1-3z) = 1-2z$. Then $A + B = 1$ and $-4A - 3B = -2$, giving $A = -1$ and $B = 2$.

Since $\frac{1}{1-cz} = \sum_{n \ge 0} c^n z^n$,

$$
G(z) = \sum_{n \ge 0} (2 \cdot 4^n - 3^n) z^n, \qquad a_n = 2 \cdot 4^n - 3^n.
$$

Check: $4a_{n-1} + 3^{n-1} = 4(2 \cdot 4^{n-1} - 3^{n-1}) + 3^{n-1} = 2 \cdot 4^n - 3 \cdot 3^{n-1} = 2 \cdot 4^n - 3^n = a_n$, and $a_0 = 2 - 1 = 1$.

## Rubric Notes

Point weight printed in the source: 30.00, attempt scored 30.00/30.00 (Question 2, state Correct).

Every answer box was marked correct in the review. The source prints no "One possible correct answer" lines for this question, so the accepted values are the attempt's entries. In blank order:

- Mengubah relasi ke deret pangkat: $k = 1$
- Ekspansi suku: i. $a_1 z^1 + a_2 z^2 + a_3 z^3 + \dots$, ii. $4 \cdot (a_0 z^1 + a_1 z^2 + a_2 z^3 + \dots)$, iii. $1 z^1 + 3 z^2 + 9 z^3 + \dots$
- Bentuk tertutup: i. $G(z) - 1$, ii. $4 z \cdot G(z)$, iii. $z(1 z^0 + 3 z^1 + 9 z^2 + \dots) = z/(1-3z)$
- $G(z) - 1 = 4 z \cdot G(z) + (z/(1-3z))$
- $G(z)(1 - 4z) = 1 + (z/(1-3z))$
- $G(z) = (1 - 2z)/((1-3z)(1 - 4z))$
- Dekomposisi parsial: penyebut $1$ dan $4$, $A = -1$, $B = 2$
- $p = 3$ dan $q = 4$

The final answer was re-checked with sympy: $a_n = 2 \cdot 4^n - 3^n$ satisfies the recurrence for $n \ge 1$ with $a_0 = 1$, and its generating function matches $(1-2z)/((1-3z)(1-4z))$.