---
id: "dm2-ik22-tutorial-03-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 3 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-03"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 3.pdf (pp. 8-11)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 3.pdf (pp. 8-11)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The paper prints no academic year or term, so both are Unknown."
  - "The source is the official Pembahasan sheet, which prints the problem together with its handwritten worked solution."
  - "The statement says hexadecimal (base 16), so C is one of the 16 digits and the other 15 digits are non-C."
---

## Problem

Sebuah turing machine mengenkripsi bahasa latin menjadi string berbasis hexadecimal (basis 16 digit). String hasil enkripsi tersebut valid jika dan hanya jika mengandung "C" berjumlah genap. Tentukan nonhomogen linear relasi rekurensinya dan ubah ke bentuk eksplisit menggunakan fungsi pembangkit!

## Hint

Track the parity of the number of C digits. Appending a non-C digit keeps the parity while appending a C flips it. Among the $16^{n-1}$ strings of length $n-1$, exactly $a_{n-1}$ have even parity and $16^{n-1} - a_{n-1}$ have odd parity.

## Solution

Let $a_n$ be the number of valid strings of length $n$, that is, hexadecimal strings with an even number of C digits. Set $a_0 = 1$, the empty string.

Split a length-$n$ string by its first digit:

- The first digit is not C: 15 choices. The remaining $n-1$ digits must still contain an even number of C, which gives $15a_{n-1}$ strings.
- The first digit is C: the remaining $n-1$ digits must contain an odd number of C. Length $n-1$ has $16^{n-1}$ strings in total and $a_{n-1}$ of them have even parity, leaving $16^{n-1} - a_{n-1}$ with odd parity.

Adding both cases,

$$
a_n = 15a_{n-1} + 16^{n-1} - a_{n-1} = 14a_{n-1} + 16^{n-1}, \qquad n \ge 1,
$$

which is the required nonhomogeneous linear recurrence. With $a_0 = 1$, $a_1 = 14 \cdot 1 + 16^0 = 15$.

Solve it with generating functions. Let $G(z) = \sum_{n \ge 0} a_n z^n$. Multiplying the recurrence by $z^n$ and summing over $n \ge 1$:

$$
\sum_{n \ge 1} a_n z^n = 14 \sum_{n \ge 1} a_{n-1} z^n + \sum_{n \ge 1} 16^{n-1} z^n.
$$

The left side is $G(z) - 1$. The two right-hand sums are $14zG(z)$ and

$$
\sum_{n \ge 1} 16^{n-1} z^n = z + 16z^2 + 16^2 z^3 + \dots = z\left(1 + 16z + 16^2 z^2 + \dots\right) = \frac{z}{1-16z}.
$$

Hence

$$
G(z) - 1 = 14zG(z) + \frac{z}{1-16z}
\quad\Rightarrow\quad
G(z)(1-14z) = 1 + \frac{z}{1-16z} = \frac{1-15z}{1-16z},
$$

so

$$
G(z) = \frac{1-15z}{(1-16z)(1-14z)}.
$$

Decompose, $\frac{1-15z}{(1-16z)(1-14z)} = \frac{A}{1-16z} + \frac{B}{1-14z}$. The combined right side has numerator

$$
A(1-14z) + B(1-16z) = (A+B) - (14A+16B)z,
$$

so $A+B = 1$ and $14A+16B = 15$. Substituting $A = 1-B$ gives $14 - 14B + 16B = 15$, that is, $2B = 1$. Thus $B = \frac{1}{2}$ and $A = \frac{1}{2}$. Therefore

$$
G(z) = \frac{1/2}{1-16z} + \frac{1/2}{1-14z} = \frac{1}{2}\sum_{n \ge 0} \left(16^n + 14^n\right) z^n,
$$

and the explicit form is

$$
a_n = \frac{1}{2}\left(16^n + 14^n\right).
$$

Check: $\frac{16^n + 14^n}{2}$ counts the even-parity strings directly, and it matches the recurrence for small $n$, with $a_1 = 15$, $a_2 = 226$, $a_3 = 3420$.

## Rubric Notes

The source prints no point weights. Official handwritten solution, transcribed (math in KaTeX).

**Modeling the recurrence (p. 8).**

$a_n$ = String dgn C berjumlah genap (String valid).

Bagi 2 kasus:

- Tanpa C di digit pertama dgn panjang $n-1$. Ada 15 digit selain C: $15 \cdot a_{n-1}$.
- C pada digit pertama (cara yg invalid). Total ada $16^{n-1}$ kemungkinan. $a_{n-1}$ merupakan banyak string yg valid. String invalid: $16^{n-1} - a_{n-1}$.

Relasi rekurensi:

$$
a_n = 15 \cdot a_{n-1} + 16^{n-1} - a_{n-1} = 14 \cdot a_{n-1} + 16^{n-1}.
$$

**Initial condition and generating function (p. 9).**

$$
\begin{aligned}
a_0 &= 1 \\
a_1 &= 14 \cdot a_0 + 16^{1-1} = 14 + 1 = 15
\end{aligned}
$$

Fungsi pembangkit:

$$
a_n = 14 \cdot a_{n-1} + 16^{n-1}
$$

$$
\sum_{n=1}^{\infty} a_n z^n = \sum_{n=1}^{\infty} 14 a_{n-1} z^n + \sum_{n=1}^{\infty} 16^{n-1} z^n
$$

$$
\begin{aligned}
\Rightarrow \sum_{n=1}^{\infty} a_n z^n &= a_1 z^1 + a_2 z^2 + a_3 z^3 + \dots \\
G(z) &= a_0 + a_1 z + a_2 z^2 + a_3 z^3 + \dots \\
\Rightarrow \sum_{n=1}^{\infty} a_n z^n &= G(z) - a_0.
\end{aligned}
$$

**Working out both sums (p. 10).**

$$
\begin{aligned}
\sum_{n=1}^{\infty} 14 a_{n-1} z^n &= 14 \sum_{n=1}^{\infty} a_{n-1} z^n \\
&= 14 \left(a_0 z^1 + a_1 z^2 + a_2 z^3 + \dots\right) \\
&= 14 z \left(a_0 + a_1 z + a_2 z^2 + \dots\right) \\
&= 14 z G(z)
\end{aligned}
$$

$$
\begin{aligned}
\sum_{n=1}^{\infty} 16^{n-1} z^n &= z + 16z^2 + 16^2 z^3 + \dots \\
&= z \left(1 + 16z + 16^2 z^2 + \dots\right) \\
&= z \left(\frac{1}{1-16z}\right) = \frac{z}{1-16z}
\end{aligned}
$$

$$
\begin{aligned}
\sum_{n=1}^{\infty} a_n z^n &= \sum_{n=1}^{\infty} 14 a_{n-1} z^n + \sum_{n=1}^{\infty} 16^{n-1} z^n \\
G(z) - a_0 &= 14zG(z) + \frac{z}{1-16z} \\
G(z) - 1 - 14zG(z) &= \frac{z}{1-16z} \\
G(z)(1-14z) &= \frac{z}{1-16z} + 1 \\
G(z)(1-14z) &= \frac{z + 1 - 16z}{1-16z} = \frac{1-15z}{1-16z} \\
G(z) &= \frac{1-15z}{(1-16z)(1-14z)}.
\end{aligned}
$$

**Partial fractions and explicit form (p. 11).**

$$
\begin{aligned}
\frac{1-15z}{(1-16z)(1-14z)} &= \frac{A}{1-16z} + \frac{B}{1-14z} \\
&= \frac{A(1-14z) + B(1-16z)}{(1-16z)(1-14z)} \\
&= \frac{A - 14Az + B - 16Bz}{(1-16z)(1-14z)} \\
&= \frac{(A+B) - (14A+16B)z}{(1-16z)(1-14z)}.
\end{aligned}
$$

$$
\begin{aligned}
A + B &= 1 \qquad A = 1 - B \\
14A + 16B &= 15 \\
14 - 14B + 16B &= 15 \\
2B &= 1 \qquad B = \frac{1}{2} \\
A &= 1 - \frac{1}{2} = \frac{1}{2}
\end{aligned}
$$

$$
\frac{A}{1-16z} = \frac{1/2}{1-16z} = \frac{1}{2} \cdot 16^n
\qquad
\frac{B}{1-14z} = \frac{1/2}{1-14z} = \frac{1}{2} \cdot 14^n
$$

Bentuk eksplisit:

$$
a_n = \frac{1}{2} \cdot 16^n + \frac{1}{2} \cdot 14^n
\qquad\Rightarrow\qquad
a_n = \frac{1}{2}\left(16^n + 14^n\right).
$$

Cross-checked with Python: direct enumeration over all hexadecimal strings of length $1$ to $4$ gives $15$, $226$, $3420$ and $51976$, matching $\frac{16^n + 14^n}{2}$ and the recurrence with $a_0 = 1$.
