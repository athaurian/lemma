---
id: "dm2-quiz-02-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz Discrete Mathematics 2 - 02"
paper_slug: "dm2-quiz-02"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 1)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no exam paper is archived. The Problem section is recovered verbatim from the statement restated at the top of the solution file."
  - "Academic year and term are not printed in the file, so both are Unknown."
---

## Problem

1. a. Tentukan relasi rekurensi dari banyaknya ternary strings $(0,1,2)$ dengan panjang $n$ yang tidak mengandung dua digit sama berurutan. [Petunjuk : tidak mengandung 00, 11, atau 22]

b. Apa initial conditionnya?

c. Berapa banyak ternary strings dengan panjang enam yang tidak mengandung dua digit sama berurutan?

## Hint

Count valid strings of length $n$ by prepending one digit to a valid string of length $n-1$: the new digit only has to differ from the old leading digit.

## Solution

Let $F(n)$ be the number of ternary strings of length $n$ with no two equal consecutive digits. Prepending one digit to a valid string of length $n-1$ gives a valid string of length $n$ whenever the new digit differs from the first digit of the shorter string, so the new digit has 2 choices and

$$F(n) = 2F(n-1) \quad \text{for } n \ge 2.$$

The initial condition is $F(1) = 3$, for the strings $0$, $1$, $2$. Unrolling the recurrence,

$$F(6) = 2^{5}F(1) = 32 \cdot 3 = 96.$$

A brute-force enumeration of all $3^{6}$ ternary strings confirms that exactly 96 have no equal adjacent digits.

## Rubric Notes

Official solution, verbatim (math in KaTeX):

1. a) $F(n)$ = banyaknya ternary string sepanjang $n$ yang tidak mengandung dua digit sama berurutan.

Misalkan string valid didefinisikan sebagai ternary string yang memenuhi kondisi yang diberikan soal dan $S_n$ adalah string panjang $n$ yang valid yaitu banyaknya ternary string sepanjang $n$ yang tidak mengandung dua digit sama berurutan.

Untuk membentuk $S_n$ kita dapat menggunakan ternary string sebanyak $n-1$ yang valid ($S_{n-1}$) ditambah dengan satu digit di paling kiri.

$1 \text{ digit} + S_{n-1}$

Dengan syarat, **1 digit tersebut** berbeda dengan **1 digit paling kiri dari $S_{n-1}$** sehingga ada dua kemungkinan. [Misal digit paling kiri $S_{n-1}$ adalah 0…., maka 1 digit paling kiri dari $S_{n-1}$-nya antara 1 atau 2.]

Sehingga relasi rekurensinya :

**$F(n) = 2 \cdot F(n-1)$** dengan $n \ge 2$.

b) Initial condition : $F_1 = 3 \to [0, 1, 2]$

c)

$$F(6) = 2F(5) = 2(2F(4)) = 4(2F(3)) = 8(2F(2)) = 16(2F(1)) = 32(3) = \mathbf{96}$$
