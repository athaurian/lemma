---
id: "dm2-uts-reg-uts-q03"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-uts-reg-uts"
question_number: 3
question_label: "3"
points: 5
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: 'Jika $hex(a)$ terdiri dari $n$ digit heksadesimal, maka $bin(a)$ akan terdiri dari $k$ bit dengan $4(n-1) < k \le 4n$.'
  - key: "2"
    text: 'Jika $bin(a)$ terdiri dari $n$ bit, maka $oct(a)$ terdiri dari $k$ digit oktal dengan $k = n/3$.'
  - key: "3"
    text: 'Jika $oct(a)$ terdiri dari $n$ digit oktal, maka banyaknya digit heksadesimal pada $hex(a)$ adalah $ceil\left(\frac{4}{3}n\right)$.'
  - key: "4"
    text: 'Jika $a = b + 2^k$, $bin(b)$ terdiri dari $n$ bit, serta $n \le k$, maka $bin(a)$ memiliki panjang $k + 1$ bit dan $n$ bit dari kanan dalam $bin(a)$ akan tepat sama dengan $bin(b)$.'
correct_choice:
  - "2"
  - "3"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UTS.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE UTS attempt review (Moodle), Question 3 partially correct (2.50/5.00)."
  - "The source PDF draws formulas as vector outlines without a text layer. Formulas were transcribed from 300-DPI page renders."
  - "Academic year and term are from the course breadcrumb (REG - Genap 2022/2023)."
---

## Problem

Notasi $bin(a)$, $oct(a)$, dan $hex(a)$ masing-masing menyatakan representasi biner, oktal, dan heksadesimal dari bilangan bulat positif $a$. Lalu $ceil(x)$ menyatakan ceiling dari $x$, yakni bilangan bulat terkecil yang lebih dari atau sama dengan $x$. Mana sajakah pernyataan yang **tidak benar** terkait sifat representasi biner, oktal, dan heksadesimal dari bilangan bulat positif $a$ dan $b$?

Select one or more:

1. Jika $hex(a)$ terdiri dari $n$ digit heksadesimal, maka $bin(a)$ akan terdiri dari $k$ bit dengan $4(n-1) < k \le 4n$.
2. Jika $bin(a)$ terdiri dari $n$ bit, maka $oct(a)$ terdiri dari $k$ digit oktal dengan $k = n/3$.
3. Jika $oct(a)$ terdiri dari $n$ digit oktal, maka banyaknya digit heksadesimal pada $hex(a)$ adalah $ceil\left(\frac{4}{3}n\right)$.
4. Jika $a = b + 2^k$, $bin(b)$ terdiri dari $n$ bit, serta $n \le k$, maka $bin(a)$ memiliki panjang $k + 1$ bit dan $n$ bit dari kanan dalam $bin(a)$ akan tepat sama dengan $bin(b)$.

## Hint

A number with $k$ binary digits lies in $[2^{k-1}, 2^k - 1]$. Convert that range to base 8 and base 16 for each statement, and test small counterexamples for the ones that claim an exact digit count.

## Solution

A positive integer $a$ with $k$ bits satisfies $2^{k-1} \le a \le 2^k - 1$, and the same sandwich in base $B$ gives $B^{j-1} \le a \le B^j - 1$ for $j$ digits.

1. $n$ hex digits means $16^{n-1} \le a \le 16^n - 1$, that is $2^{4(n-1)} \le a < 2^{4n}$. So $k$ satisfies $4(n-1) < k \le 4n$. **Benar**.
2. $n$ bits does not force $k = n/3$ octal digits, since $k = ceil(n/3)$. Counterexample: $a = 9 = (1001)_2$ has $n = 4$ bits and $oct(9) = 11$ has 2 digits, while $n/3 = 4/3$. **Tidak benar**.
3. $n$ octal digits gives at most $3n$ bits, so the hex digit count is $ceil(k/4)$ with $k \le 3n$, not $ceil(4n/3)$. Counterexample: $a = 7 = (7)_8$ has $n = 1$ octal digit and $hex(7) = 7$ has 1 digit, while $ceil(4/3) = 2$. **Tidak benar**.
4. $b$ has $n$ bits and $n \le k$, so $b < 2^n \le 2^k$. Adding $2^k$ sets bit $k$ with no carry, so $bin(a)$ is a 1 followed by the $k$-bit padding of $b$: length $k + 1$, and the low $n$ bits are exactly $bin(b)$. **Benar**.

The statements that are not true are 2 and 3.

## Rubric Notes

Point weight printed in the source: 5.00, attempt scored 2.50/5.00 (Question 3, state Partially correct).

Official correct answers, verbatim from the review:

- Jika $oct(a)$ terdiri dari $n$ digit oktal, maka banyaknya digit heksadesimal pada $hex(a)$ adalah $ceil\left(\frac{4}{3}n\right)$.
- Jika $bin(a)$ terdiri dari $n$ bit, maka $oct(a)$ terdiri dari $k$ digit oktal dengan $k = n/3$.

Re-checked exhaustively in Python for all $a < 20000$: statement 1 holds for every $a$, statements 2 and 3 each fail on small examples, and statement 4 holds whenever $n \le k$.
