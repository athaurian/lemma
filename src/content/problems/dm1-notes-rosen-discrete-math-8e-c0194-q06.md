---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 6
question_label: "2.4 #6"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q06.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 200)"
has_diagram: false
references:
  - kind: section
    label: Section 4.2
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 284
    excerpt: 4.2 Integer Representations and Algorithms EXAMPLE 1

---

## Problem

List the first 10 terms of each of these sequences.

a) the sequence obtained by starting with 10 and obtaining each term by subtracting 3 from the previous term

b) the sequence whose $n$th term is the sum of the first $n$ positive integers

c) the sequence whose $n$th term is $3^n - 2^n$

d) the sequence whose $n$th term is $\lfloor \sqrt{n} \rfloor$

e) the sequence whose first two terms are 1 and 5 and each succeeding term is the sum of the two previous terms

f) the sequence whose $n$th term is the largest integer whose binary expansion (defined in Section 4.2) has $n$ bits (Write your answer in decimal notation.)

g) the sequence whose terms are constructed sequentially as follows: start with 1, then add 1, then multiply by 1, then add 2, then multiply by 2, and so on

h) the sequence whose $n$th term is the largest integer $k$ such that $k! \le n$

## Hint

Generate the terms one at a time from each rule. For (f), an $n$-bit binary number is at most $2^n - 1$. For (h), compare $k!$ with $n$.

## Solution

a) $\boxed{10, 7, 4, 1, -2, -5, -8, -11, -14, -17}$.

b) $n(n+1)/2$: $\boxed{1, 3, 6, 10, 15, 21, 28, 36, 45, 55}$.

c) $3^n - 2^n$: $\boxed{1, 5, 19, 65, 211, 665, 2059, 6305, 19171, 58025}$.

d) $\lfloor \sqrt{n} \rfloor$: $\boxed{1, 1, 1, 2, 2, 2, 2, 2, 3, 3}$.

e) $a_n = a_{n-1} + a_{n-2}$ with $a_1 = 1$, $a_2 = 5$: $\boxed{1, 5, 6, 11, 17, 28, 45, 73, 118, 191}$.

f) The largest $n$-bit number is $2^n - 1$: $\boxed{1, 3, 7, 15, 31, 63, 127, 255, 511, 1023}$.

g) $\boxed{1, 2, 2, 4, 8, 11, 33, 37, 148, 153}$ (add $1$, multiply by $1$, add $2$, multiply by $2$, add $3$, multiply by $3$, and so on).

h) The largest $k$ with $k! \le n$: $\boxed{1, 2, 2, 2, 2, 3, 3, 3, 3, 3}$.
