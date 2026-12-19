---
id: "dm2-ik22-tutorial-03-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 3 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-03"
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
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 3.pdf (pp. 2-3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 3.pdf (pp. 2-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The paper prints no academic year or term, so both are Unknown."
  - "The source is the official Pembahasan sheet, which prints the problem together with its handwritten worked solution."
  - "The handwritten shorthand u/ (untuk) is expanded in the rubric transcription."
  - "The first working line of the official solution mixes indices (a_12 on the left, a_{n-k} on the right). The next line expands it correctly."
---

## Problem

Negara bernama Emde menggunakan mata uang MD (Matdis Dollar) yang memiliki berbagai macam uang pecahan. Terdapat dua jenis uang, yaitu Koin dengan nominal MD 1, MD 2, MD 5, serta Kertas dengan nominal MD 5, MD 10, dan MD 20. Tentukan model relasi rekurensi untuk menghitung banyaknya cara membayar MD $n$ apabila urutan koin dan kertas diperhatikan. Kemudian, hitung juga banyaknya cara membayar sejumlah MD 12. [Soal modifikasi dari Tutorial 3 (2022)]

## Hint

Let $a_n$ be the number of ordered payment sequences for MD $n$ and split on the last item paid. Each denomination $d$ contributes $a_{n-d}$, and MD 5 appears twice because it exists as both a coin and a paper.

## Solution

Let $a_n$ be the number of ordered ways to pay MD $n$ with the coins $1, 2, 5$ and the papers $5, 10, 20$. Since the order matters, the last item paid is one of the six denominations, so for $n \ge 1$

$$a_n = a_{n-1} + a_{n-2} + 2a_{n-5} + a_{n-10} + a_{n-20},$$

with $a_0 = 1$ and $a_n = 0$ for $n < 0$. The coefficient $2$ on $a_{n-5}$ is there because MD 5 is available as a coin and as a paper.

The small values come from direct enumeration: $a_1 = 1$, $a_2 = 2$, $a_3 = 3$, $a_4 = 5$, $a_5 = 10$. Then

$$
\begin{aligned}
a_6 &= a_5 + a_4 + 2a_1 = 10 + 5 + 2 = 17,\\
a_7 &= a_6 + a_5 + 2a_2 = 17 + 10 + 4 = 31,\\
a_8 &= a_7 + a_6 + 2a_3 = 31 + 17 + 6 = 54.
\end{aligned}
$$

For $a_{12}$, expand with the recurrence and collect terms:

$$
\begin{aligned}
a_{12} &= a_{11} + a_{10} + 2a_7 + a_2 \\
&= (a_{10} + a_9 + 2a_6 + a_1) + a_{10} + 2a_7 + a_2 \\
&= 2a_{10} + a_9 + 2a_7 + 2a_6 + a_2 + a_1 \\
&= 2(a_9 + a_8 + 2a_5 + a_0) + a_9 + 2a_7 + 2a_6 + a_2 + a_1 \\
&= 3a_9 + 2a_8 + 2a_7 + 2a_6 + 4a_5 + a_2 + a_1 + 2a_0 \\
&= 3(a_8 + a_7 + 2a_4) + 2a_8 + 2a_7 + 2a_6 + 4a_5 + a_2 + a_1 + 2a_0 \\
&= 5a_8 + 5a_7 + 2a_6 + 4a_5 + 6a_4 + a_2 + a_1 + 2a_0.
\end{aligned}
$$

Substituting $a_8 = 54$, $a_7 = 31$, $a_6 = 17$, $a_5 = 10$, $a_4 = 5$, $a_2 = 2$, $a_1 = 1$ and $a_0 = 1$:

$$
a_{12} = 5(54) + 5(31) + 2(17) + 4(10) + 6(5) + 2 + 1 + 2(1) = 270 + 155 + 34 + 40 + 30 + 2 + 1 + 2 = 534.
$$

So MD 12 can be paid in $534$ ordered ways.

## Rubric Notes

The source prints no point weights. Official handwritten solution, transcribed (math in KaTeX):

**Denomination mapping.** Relasi Rekurensi: $a_{n-1} + a_{n-2} + 2a_{n-5} + a_{n-10} + a_{n-20}$, with MD 1 koin under $a_{n-1}$, MD 2 koin under $a_{n-2}$, MD 5 koin/kertas under $2a_{n-5}$, MD 10 kertas under $a_{n-10}$ and MD 20 kertas under $a_{n-20}$.

**Counting table for the first values (p. 2).**

- 1 MD: $1$ (1)
- 2 MD: $1+1$, $2$ (2)
- 3 MD: $1+1+1$, $2+1$, $1+2$ (3)
- 4 MD: $1+1+1+1$, $2+1+1$, $1+2+1$, $1+1+2$, $2+2$ (5)
- 5 MD: $1+1+1+1+1$, $2+1+1+1$, $1+2+1+1$, $1+1+2+1$, $1+1+1+2$, $2+2+1$, $2+1+2$, $1+2+2$, $5$, $5$ (10)

**Evaluation.**

Berapa cara untuk MD 12? Diket: $a_0 = 1$ dan $a_1 = 1$ (karena untuk menghasilkan MD 0 ada 1 cara).

$$
\begin{aligned}
a_{12} &= a_{n-1} + a_{n-2} + 2a_{n-5} + a_{n-10} \quad [\text{as written}] \\
&= a_{11} + a_{10} + 2 \cdot a_7 + a_2 \\
&= (a_{10} + a_9 + 2a_6 + a_1) + a_{10} + 2a_7 + a_2 \\
&= 2a_{10} + a_9 + 2a_7 + 2a_6 + a_2 + a_1 \\
&= 2(a_9 + a_8 + 2a_5 + a_0) + a_9 + 2a_7 + 2a_6 + a_2 + a_1 \\
&= 3a_9 + 2a_8 + 2a_7 + 2a_6 + 4a_5 + a_2 + a_1 + 2a_0 \\
&= 3(a_8 + a_7 + 2a_4) + 2a_8 + 2a_7 + 2a_6 + 4a_5 + a_2 + a_1 + 2a_0 \\
&= 5a_8 + 5a_7 + 2a_6 + 4a_5 + 6a_4 + a_2 + a_1 + 2a_0.
\end{aligned}
$$

Supporting values, as written:

$$
\begin{aligned}
a_6 &= a_5 + a_4 + 2a_1 = 10 + 5 + 2 \cdot 1 = 17 \\
a_7 &= a_6 + a_5 + 2a_2 = 17 + 10 + 2 \cdot 2 = 31 \\
a_8 &= a_7 + a_6 + 2a_3 = 31 + 17 + 2 \cdot 3 = 54
\end{aligned}
$$

Final line:

$$
\begin{aligned}
a_{12} &= 5 \cdot 54 + 5 \cdot 31 + 2 \cdot 17 + 4 \cdot 10 + 6 \cdot 5 + 2 + 1 + 2 \cdot 1 \\
&= 270 + 155 + 34 + 40 + 30 + 2 + 1 + 2 \\
&= 534 \text{ cara}
\end{aligned}
$$

Cross-checked with Python: brute-force enumeration of ordered sums over the coin and paper denominations gives $534$ for $n = 12$, and the recurrence reproduces $a_0$ to $a_{12}$ exactly.
