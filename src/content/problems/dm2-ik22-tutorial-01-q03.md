---
id: "dm2-ik22-tutorial-01-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 1 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-01"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Soal dan Pembahasan Tutorial 1.pdf (p. 3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Soal dan Pembahasan Tutorial 1.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The paper prints no academic year or term, so both are Unknown."
  - "The paper labels this item under 'Materi : Representasi Integer'."
---

## Problem

Carilah ekspansi heksadesimal dari $(111110101011101001)_2$

## Hint

Either convert the binary numeral to decimal and then divide repeatedly by $16$, collecting the remainders, or group the binary digits into blocks of four from the right and map each block to one hexadecimal digit.

## Solution

**Method 1: binary to decimal, then decimal to hexadecimal.**

Expanding the binary numeral over the powers of two:

$$
\begin{aligned}
(111110101011101001)_2 &= 2^{17} + 2^{16} + 2^{15} + 2^{14} + 2^{13} + 2^{11} + 2^{9} + 2^{7} + 2^{6} + 2^{5} + 2^{3} + 2^{0} \\
&= 256745
\end{aligned}
$$

Then divide repeatedly by $16$ and collect the remainders:

$$
\begin{aligned}
256745 &= 16 \cdot 16046 + 9 \\
16046 &= 16 \cdot 1002 + 14 \\
1002 &= 16 \cdot 62 + 10 \\
62 &= 16 \cdot 3 + 14 \\
3 &= 16 \cdot 0 + 3
\end{aligned}
$$

Reading the remainders from the bottom up gives $3, 14, 10, 14, 9$. Since $E$ represents $14$ and $A$ represents $10$, the result is $(3EAE9)_{16}$.

**Method 2: one hexadecimal digit per four binary digits.**

Group the binary digits in fours from the right, padding the left with zeros:

$$
\begin{aligned}
(1001)_2 &= (9)_{10} = (9)_{16} \\
(1110)_2 &= (14)_{10} = (E)_{16} \\
(1010)_2 &= (10)_{10} = (A)_{16} \\
(1110)_2 &= (14)_{10} = (E)_{16} \\
(0011)_2 &= (3)_{10} = (3)_{16}
\end{aligned}
$$

Reading from the bottom up gives $(3EAE9)_{16}$.

Both methods agree, and $(3EAE9)_{16} = 256745 = (111110101011101001)_2$.

## Rubric Notes

The source prints no point weights. Official solution's key lines, verbatim (math in KaTeX):

**Cara 1.** Mengubah representasi bilangan biner ke bentuk desimal terlebih dahulu:

$$(111110101011101001)_2 = 2^{17} + 2^{16} + 2^{15} + 2^{14} + 2^{13} + 2^{11} + 2^{9} + 2^{7} + 2^{6} + 2^{5} + 2^{3} + 2^{0} = 256745$$

Mengubah bentuk desimal ke heksadesimal:

$$
\begin{aligned}
256745 &= 16 \cdot 16046 + 9 \\
16046 &= 16 \cdot 1002 + 14 \\
1002 &= 16 \cdot 62 + 10 \\
62 &= 16 \cdot 3 + 14 \\
3 &= 16 \cdot 0 + 3
\end{aligned}
$$

Urutkan sisa hasil baginya dari paling bawah: 3 14 10 14 9. Maka hasilnya adalah $(3EAE9)_{16}$ karena E adalah representasi heksadesimal dari 14 dan A adalah representasi heksadesimal dari 10.

**Cara 2.** Mengubah setiap empat digit biner menjadi satu digit heksadesimal:

$$
\begin{aligned}
(1001)_2 &= (9)_{10} = (9)_{16} \\
(1110)_2 &= (14)_{10} = (E)_{16} \\
(1010)_2 &= (10)_{10} = (A)_{16} \\
(1110)_2 &= (14)_{10} = (E)_{16} \\
(0011)_2 &= (3)_{10} = (3)_{16}
\end{aligned}
$$

Jika dibaca dari paling bawah hasilnya adalah $(3EAE9)_{16}$.

Cross-checked with SymPy: `int("111110101011101001", 2)` gives $256745$, and `hex(256745)` gives `0x3eae9`.
